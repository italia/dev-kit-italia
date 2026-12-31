/* eslint-disable prefer-destructuring */
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { FormControl } from './form-control.js';

//
// We store a WeakMap of forms + controls so we can keep references to all FormControl within a given form. As
// elements connect and disconnect to/from the DOM, their containing form is used as the key and the form control is
// added and removed from the form's set, respectively.
//
export const formCollections: WeakMap<HTMLFormElement, Set<FormControl>> = new WeakMap();

//
// We store a WeakMap of reportValidity() overloads so we can override it when form controls connect to the DOM and
// restore the original behavior when they disconnect.
//
const reportValidityOverloads: WeakMap<HTMLFormElement, () => boolean> = new WeakMap();
const checkValidityOverloads: WeakMap<HTMLFormElement, () => boolean> = new WeakMap();

//
// We store a Set of controls that users have interacted with. This allows us to determine the interaction state
// without littering the DOM with additional data attributes.
//
const userInteractedControls: WeakSet<FormControl> = new WeakSet();

//
// We store a WeakMap of interactions for each form control so we can track when all conditions are met for validation.
//
const interactions = new WeakMap<FormControl, string[]>();

export interface FormControlControllerOptions {
  /** A function that returns the form containing the form control. */
  form: (input: FormControl) => HTMLFormElement | null;
  /** A function that returns the form control's name, which will be submitted with the form data. */
  name: (input: FormControl) => string;
  /** A function that returns the form control's current value. */
  value: (input: FormControl) => unknown | unknown[];
  /** A function that returns the form control's current disabled state. If disabled, the value won't be submitted. */
  disabled: (input: FormControl) => boolean;
  // /**
  //  * A function that maps to the form control's reportValidity() function. When the control is invalid, this will
  //  * prevent submission and trigger the browser's constraint violation warning.
  //  */
  reportValidity: (input: FormControl) => boolean;

  // /**
  //  * A function that maps to the form control's `checkValidity()` function. When the control is invalid, this will return false.
  //  *   this is helpful is you want to check validation without triggering the native browser constraint violation warning.
  //  */
  checkValidity: (input: FormControl) => boolean;
  /** A function that sets the form control's value */
  setValue: (input: FormControl, value: unknown) => void;
  /**
   * A function that reads the state to restore when the form is reset. It runs once, after the first render, and its
   * result is passed to `setValue()` on reset. Without it, a reset calls `setValue()` with an empty string.
   */
  getInitial?: (input: FormControl) => unknown;
  /**
   * An array of event names to listen to. When all events in the list are emitted, the control will receive validity
   * states such as user-valid and user-invalid.user interacted validity states. */
  assumeInteractionOn: string[];
}

/** A reactive controller to allow form controls to participate in form submission, validation, etc. */
export class FormControlController implements ReactiveController {
  host: FormControl & ReactiveControllerHost;

  form?: HTMLFormElement | null;

  options: FormControlControllerOptions;

  submittedOnce: boolean = false;

  private initial: unknown = '';

  private initialRead = false;

  constructor(host: ReactiveControllerHost & FormControl, options?: Partial<FormControlControllerOptions>) {
    (this.host = host).addController(this);
    this.options = {
      form: (input) => {
        // If there's a form attribute, use it to find the target form by id
        // Controls may not always reflect the 'form' property. For example, `<it-button>` doesn't reflect.
        const formId = input.form;

        if (formId) {
          const root = input.getRootNode() as Document | ShadowRoot | HTMLElement;
          const form = root.querySelector(`#${formId}`);

          if (form) {
            return form as HTMLFormElement;
          }
        }

        return input.closest('form');
      },
      name: (input) => input.name,
      value: (input) => input.value,
      disabled: (input) => input.disabled ?? false,
      reportValidity: (input: FormControl) =>
        typeof input.reportValidity === 'function' ? input.reportValidity() : true,
      checkValidity: (input: FormControl) => (typeof input.checkValidity === 'function' ? input.checkValidity() : true),
      setValue: (input, value) => {
        // eslint-disable-next-line no-param-reassign
        input.value = value as string;
      },
      assumeInteractionOn: ['it-input'],
      ...options,
    };
  }

  hostConnected() {
    const form = this.options.form(this.host);
    if (form) {
      this.attachForm(form);
    }

    // Listen for interactions
    interactions.set(this.host, []);
    this.options.assumeInteractionOn.forEach((event) => {
      this.host.addEventListener(event, this.handleInteraction);
    });
  }

  hostDisconnected() {
    this.detachForm();

    // Clean up interactions
    interactions.delete(this.host);
    this.options.assumeInteractionOn.forEach((event) => {
      this.host.removeEventListener(event, this.handleInteraction);
    });
  }

  hostUpdated() {
    if (!this.initialRead) {
      this.initialRead = true;
      // Wait for the host's own firstUpdated(), which may still set the value, but not for the page's next change
      queueMicrotask(() => {
        this.initial = this.options.getInitial?.(this.host) ?? '';
      });
    }

    const form = this.options.form(this.host);

    // Detach if the form no longer exists
    if (!form) {
      this.detachForm();
    }

    // If the form has changed, reattach it
    if (form && this.form !== form) {
      this.detachForm();
      this.attachForm(form);
    }

    if (this.host.hasUpdated) {
      this.setValidity(this.host.validity.valid);
    }
  }

  private attachForm(form?: HTMLFormElement) {
    if (form) {
      this.form = form;

      // Add this element to the form's collection
      if (formCollections.has(this.form)) {
        formCollections.get(this.form)!.add(this.host);
      } else {
        formCollections.set(this.form, new Set<FormControl>([this.host]));
      }

      this.form.addEventListener('formdata', this.handleFormData);
      this.form.addEventListener('submit', this.handleFormSubmit);
      this.form.addEventListener('reset', this.handleFormReset);

      // Overload the form's reportValidity() method so it looks at FormControl
      if (!reportValidityOverloads.has(this.form)) {
        reportValidityOverloads.set(this.form, this.form.reportValidity);
        this.form.reportValidity = () => this.reportFormValidity();
      }

      // Overload the form's checkValidity() method so it looks at FormControl
      if (!checkValidityOverloads.has(this.form)) {
        checkValidityOverloads.set(this.form, this.form.checkValidity);
        this.form.checkValidity = () => this.checkFormValidity();
      }
    } else {
      this.form = undefined;
    }
  }

  private detachForm() {
    if (!this.form) return;

    const formCollection = formCollections.get(this.form);

    if (!formCollection) {
      return;
    }
    this.submittedOnce = false;

    // Remove this host from the form's collection
    formCollection.delete(this.host);

    // Check to make sure there's no other form controls in the collection. If we do this
    // without checking if any other controls are still in the collection, then we will wipe out the
    // validity checks for all other elements.
    // see: https://github.com/shoelace-style/shoelace/issues/1703
    if (formCollection.size <= 0) {
      this.form.removeEventListener('formdata', this.handleFormData);
      this.form.removeEventListener('submit', this.handleFormSubmit);
      this.form.removeEventListener('reset', this.handleFormReset);

      // Remove the overload and restore the original method
      if (reportValidityOverloads.has(this.form)) {
        this.form.reportValidity = reportValidityOverloads.get(this.form)!;
        reportValidityOverloads.delete(this.form);
      }

      if (checkValidityOverloads.has(this.form)) {
        this.form.checkValidity = checkValidityOverloads.get(this.form)!;
        checkValidityOverloads.delete(this.form);
      }

      // So it looks weird here to not always set the form to undefined. But I _think_ if we unattach this.form here,
      // we end up in this fun spot where future validity checks don't have a reference to the form validity handler.
      // First form element in sets the validity handler. So we can't clean up `this.form` until there are no other form elements in the form.
      this.form = undefined;
    }
  }

  private handleFormData = (event: FormDataEvent) => {
    // console.log('handleFormData');
    const disabled = this.options.disabled(this.host);
    const name = this.options.name(this.host);
    const value = this.options.value(this.host);
    const tagName = this.host.tagName.toLowerCase();

    // For buttons, we only submit the value if they were the submitter. This is currently done in doAction() by
    // injecting the name/value on a temporary button, so we can just skip them here.
    const isButton = tagName === 'it-button';

    if (
      this.host.isConnected &&
      !disabled &&
      !isButton &&
      typeof name === 'string' &&
      name.length > 0 &&
      typeof value !== 'undefined'
    ) {
      switch (tagName) {
        case 'it-radio':
          if ((this.host as any).checked) {
            event.formData.append(name, value as string);
          }
          break;
        case 'it-checkbox':
        case 'it-toggle':
          if ((this.host as any).checked) {
            if (event.formData.getAll(name).indexOf(value as string) < 0) {
              // handle group checkbox
              event.formData.append(name, value as string);
            }
          }
          break;
        case 'it-checkbox-group':
        case 'it-toggle-group':
          // non settare valori in formData, perchè ogni singola checkbox setta il suo valore
          break;
        case 'it-upload':
          // value is File[] — append each File object directly (not as string)
          if (Array.isArray(value)) {
            (value as File[]).forEach((file) => {
              event.formData.append(name, file);
            });
          }
          break;
        case 'it-upload-avatar':
        case 'it-upload-drag-drop':
          // value is the chosen File, null or (avatar only) the URL of the pre-filled image: only a File is submitted
          if (value instanceof File) {
            event.formData.append(name, value);
          }
          break;
        default:
          if (Array.isArray(value)) {
            (value as unknown[]).forEach((val) => {
              event.formData.append(name, (val as string | number | boolean).toString());
            });
          } else {
            event.formData.append(name, (value as string | number | boolean).toString());
          }
      }
    }
  };

  private handleFormSubmit = (event: Event) => {
    const disabled = this.options.disabled(this.host);
    const reportValidity = this.options.reportValidity;

    // Update the interacted state for all controls when the form is submitted
    if (this.form && !this.form.noValidate) {
      formCollections.get(this.form)?.forEach((control) => {
        this.setUserInteracted(control, true);
      });
    }

    const resReportValidity = reportValidity(this.host);

    if (this.form && !this.form.noValidate && !disabled && !resReportValidity) {
      event.preventDefault();
      // event.stopImmediatePropagation(); // se lo attiviamo, valida un campo alla volta

      // Scroll al primo controllo non valido
      const formControls = formCollections.get(this.form);
      if (formControls) {
        for (const control of formControls) {
          if (!control.validity?.valid) {
            // Scroll smooth verso il controllo non valido
            control.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
            });
            break;
          }
        }
      }
    }
    this.submittedOnce = true;
  };

  private handleFormReset = () => {
    this.submittedOnce = false;
    this.options.setValue(this.host, this.initial);
    // The error left from before the reset would block the next submit, even with a valid initial value
    if (!this.host.customValidation && this.host.validationMessage) {
      this.host.setCustomValidity('');
      // aria-invalid is read from the inner field while rendering, so once more now that it holds the restored value
      this.host.updateComplete.then(() => this.host.requestUpdate());
    }
    this.setUserInteracted(this.host, false);
    interactions.set(this.host, []);
  };

  private handleInteraction = (event: Event) => {
    const emittedEvents = interactions.get(this.host)!;

    if (!emittedEvents.includes(event.type)) {
      emittedEvents.push(event.type);
    }

    // Mark it as user-interacted as soon as all associated events have been emitted
    if (emittedEvents.length === this.options.assumeInteractionOn.length) {
      this.setUserInteracted(this.host, true);
    }
  };

  private checkFormValidity = () => {
    // console.log('checkFormValidity');
    //
    // This is very similar to the `reportFormValidity` function, but it does not trigger native constraint validation
    // Allow the user to simply check if the form is valid and handling validity in their own way.
    //
    // We preserve the original method in a WeakMap, but we don't call it from the overload because that would trigger
    // validations in an unexpected order. When the element disconnects, we revert to the original behavior. This won't
    // be necessary once we can use ElementInternals.
    //
    // Note that we're also honoring the form's novalidate attribute.
    //
    if (this.form && !this.form.noValidate) {
      // This seems sloppy, but checking all elements will cover native inputs, Shoelace inputs, and other custom
      // elements that support the constraint validation API.
      const elements = this.form.querySelectorAll<HTMLInputElement>('*');

      for (const element of elements) {
        if (typeof element.checkValidity === 'function') {
          if (!element.checkValidity()) {
            return false;
          }
        }
      }
    }

    return true;
  };

  private reportFormValidity = () => {
    // console.log('reportFormValidity');
    //
    // FormControl work hard to act like regular form controls. They support the Constraint Validation API
    // and its associated methods such as setCustomValidity() and reportValidity(). However, the HTMLFormElement also
    // has a reportValidity() method that will trigger validation on all child controls. Since we're not yet using
    // ElementInternals, we need to overload this method so it looks for any element with the reportValidity() method.
    //
    // We preserve the original method in a WeakMap, but we don't call it from the overload because that would trigger
    // validations in an unexpected order. When the element disconnects, we revert to the original behavior. This won't
    // be necessary once we can use ElementInternals.
    //
    // Note that we're also honoring the form's novalidate attribute.
    //
    if (this.form && !this.form.noValidate) {
      // This seems sloppy, but checking all elements will cover native inputs, Shoelace inputs, and other custom
      // elements that support the constraint validation API.
      const elements = this.form.querySelectorAll<HTMLInputElement>('*');

      for (const element of elements) {
        if (typeof element.reportValidity === 'function') {
          if (!element.reportValidity()) {
            return false;
          }
        }
      }
    }

    return true;
  };

  // eslint-disable-next-line class-methods-use-this
  private setUserInteracted(el: FormControl, hasInteracted: boolean) {
    if (hasInteracted) {
      userInteractedControls.add(el);
    } else {
      userInteractedControls.delete(el);
    }

    el.requestUpdate();
  }

  private doAction(type: 'submit' | 'reset', submitter?: HTMLInputElement | any) {
    // console.log('doaction', type);
    if (this.form) {
      const button = document.createElement('button');
      button.type = type;
      button.style.position = 'absolute';
      button.style.width = '0';
      button.style.height = '0';
      button.style.clipPath = 'inset(50%)';
      button.style.overflow = 'hidden';
      button.style.whiteSpace = 'nowrap';

      // Pass name, value, and form attributes through to the temporary button
      if (submitter) {
        button.name = submitter.name;
        button.value = submitter.value;

        ['formaction', 'formenctype', 'formmethod', 'formnovalidate', 'formtarget'].forEach((attr) => {
          if (submitter.hasAttribute(attr)) {
            button.setAttribute(attr, submitter.getAttribute(attr)!);
          }
        });
      }

      this.form.append(button);
      button.click();
      button.remove();
    }
  }

  /** Returns the associated `<form>` element, if one exists. */
  getForm() {
    return this.form ?? null;
  }

  /** Resets the form, restoring all the control to their default value */
  reset(submitter?: HTMLInputElement | any) {
    this.doAction('reset', submitter);
  }

  /**
   * Submits the form as a native text field does when Enter is pressed: through the form's submit button if there is
   * one (nothing happens when it is disabled), otherwise only if this is the form's only text field.
   */
  implicitSubmit() {
    // Not this.form: it can still be the old form after the control is moved out of it
    const form = this.options.form(this.host);
    if (!form) return;

    // form.elements leaves out the image buttons
    const imageButtons = Array.from(form.querySelectorAll<HTMLInputElement>('input[type="image"]'));
    const elements = Array.from(form.elements) as HTMLInputElement[];
    const button = [...elements, ...imageButtons].find(
      (el) =>
        (['button', 'it-button'].includes(el.localName) && el.type === 'submit') ||
        (el.localName === 'input' && ['submit', 'image'].includes(el.type)),
    );

    if (button) {
      if (button.disabled || button.matches(':disabled')) return;
      // it-button submits when its inner button is clicked
      (button.shadowRoot?.querySelector('button') ?? button).click();
      return;
    }

    const notText = ['hidden', 'checkbox', 'radio', 'file', 'button', 'reset', 'range', 'color'];
    const nativeFields = elements.filter((el) => el.localName === 'input' && !notText.includes(el.type));
    // Looked up in the page and not in formCollections: every package bundles its own copy of it
    const kitFields = Array.from(
      (form.getRootNode() as ParentNode).querySelectorAll<FormControl>('it-input, it-autocomplete'),
    ).filter((el) => this.options.form(el) === form && (el as any).type !== 'textarea');
    if (nativeFields.length + kitFields.length <= 1) form.requestSubmit();
  }

  /** Submits the form, triggering validation and form data injection. */
  submit(submitter?: HTMLInputElement | any) {
    // Calling form.submit() bypasses the submit event and constraint validation. To prevent this, we can inject a
    // native submit button into the form, "click" it, then remove it to simulate a standard form submission.
    this.doAction('submit', submitter);
  }

  /**
   * Synchronously sets the form control's validity. Call this when you know the future validity but need to update
   * the host element immediately, i.e. before Lit updates the component in the next update.
   */
  setValidity(isValid: boolean) {
    const host = this.host;
    const hasInteracted = Boolean(userInteractedControls.has(host));
    const required = Boolean(host.required);

    //
    // We're mapping the following "states" to data attributes. In the future, we can use ElementInternals.states to
    // create a similar mapping, but instead of [data-invalid] it will look like :--invalid.
    //
    // See this RFC for more details: https://github.com/shoelace-style/shoelace/issues/1011
    //
    host.toggleAttribute('data-required', required);
    host.toggleAttribute('data-optional', !required);
    host.toggleAttribute('data-invalid', !isValid);
    host.toggleAttribute('data-valid', isValid);
    host.toggleAttribute('data-user-invalid', !isValid && hasInteracted);
    host.toggleAttribute('data-user-valid', isValid && hasInteracted);
  }

  userInteracted() {
    const hasInteracted = Boolean(userInteractedControls.has(this.host));

    return hasInteracted;
  }

  /**
   * Updates the form control's validity based on the current value of `host.validity.valid`. Call this when anything
   * that affects constraint validation changes so the component receives the correct validity states.
   */
  updateValidity() {
    const host = this.host;
    this.setValidity(host.validity.valid);
  }

  /**
   * Dispatches a non-bubbling, cancelable custom event of type `it-invalid`.
   * If the `it-invalid` event will be cancelled then the original `invalid`
   * event (which may have been passed as argument) will also be cancelled.
   * If no original `invalid` event has been passed then the `it-invalid`
   * event will be cancelled before being dispatched.
   */
  emitInvalidEvent(originalInvalidEvent?: Event) {
    const itInvalidEvent = new CustomEvent<Record<PropertyKey, never>>('it-invalid', {
      bubbles: false,
      composed: false,
      cancelable: true,
      detail: {},
    });

    if (!originalInvalidEvent) {
      itInvalidEvent.preventDefault();
    }

    if (!this.host.dispatchEvent(itInvalidEvent)) {
      originalInvalidEvent?.preventDefault();
    }
  }
}
