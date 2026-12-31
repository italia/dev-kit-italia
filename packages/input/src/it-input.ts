import { setAttributes, FormControl } from '@italia/globals';
import { registerTranslation } from '@italia/i18n';
import { html, nothing } from 'lit';
import { customElement, property, state, queryAssignedElements } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { when } from 'lit/directives/when.js';
import { live } from 'lit/directives/live.js';
import {
  calculateScore,
  scoreColor,
  scoreText,
  suggestionsConfig,
  calcCompletedSuggestions,
} from './helpers/password.js';

import { type InputType, type Sizes, type Suggestion } from './types.js';
import it from './locales/it.js';
import styles from './input.scss';

registerTranslation(it);

@customElement('it-input')
export class ItInput extends FormControl {
  static styles = styles;

  @state()
  private _slotPrepend: HTMLSlotElement | null = null;

  @state()
  private _slotAppend: HTMLSlotElement | null = null;

  /**
   * The type of input. Works the same as a native `<input>` element, but only a subset of types are supported. Defaults
   * to `text`.
   */
  @property({ type: String })
  type: InputType = 'text';

  /** The input's size. */
  @property()
  size?: Sizes;

  /**
   * Purpose of the field, passed to the inner control: it lets browsers and assistive technologies recognise it
   * (e.g. `email`, `current-password`). Takes the same values as the native attribute.
   */
  @property({ type: String })
  autocomplete?: string;

  /** If you want number-input to be adaptive in width */
  @property({ type: Boolean })
  adaptive = false;

  /** If you want label to be hidden. */
  @property({ type: Boolean, attribute: 'label-hidden' })
  labelHidden = false;

  /** Placeholder text to show as a hint when the input is empty. */
  @property({ type: String })
  placeholder = '';

  /** The input's help text. */
  @property({ type: String, attribute: 'support-text' })
  supportText = '';

  /** If you want the input to be displayed as plaintext. */
  @property({ type: Boolean })
  plaintext = false;

  /** If the input is read-only. */
  @property({ type: Boolean })
  readonly = false;

  /** If your input is of type 'password' and you want to display a strength meter */
  @property({ type: Boolean, attribute: 'strength-meter' })
  passwordStrengthMeter = false;

  /** If your input is of type 'password' and you want to show password suggestions. */
  @property({ type: Boolean })
  suggestions = false;

  @queryAssignedElements({ slot: 'label' })
  labelElements!: HTMLElement[];

  get label(): string {
    if (this.labelElements.length > 0) {
      return this.labelElements[0].innerText.trim();
    }
    return '';
  }

  @state()
  private _passwordVisible = false;

  @state()
  private _strengthInfos = '';

  @state()
  private _score = 0;

  get slotted() {
    return this._slotPrepend || this._slotAppend;
  }

  firstUpdated() {
    // this.addFocus(this.inputElement); //NON serve per il momento perche sfruttiamo :focus-visible. Per gli input focus-visible si attiva anche al click perchè è il browser che lo gestisce
    this._slotPrepend = this.querySelector('[slot="prepend"]');
    this._slotAppend = this.querySelector('[slot="append"]');

    this._slotPrepend?.addEventListener('slotchange', () => {
      this.requestUpdate();
    });

    this._slotAppend?.addEventListener('slotchange', () => {
      this.requestUpdate();
    });
  }

  override connectedCallback() {
    super.connectedCallback?.();

    if (this.type === 'password' && this.minlength < 0) {
      this.minlength = 8; // set default minlength for password
    }
    this._handleReady();
  }

  override updated(changedProperties: Map<string | number | symbol, unknown>) {
    super.updated?.(changedProperties);

    // logger
    if (this.passwordStrengthMeter && this.type !== 'password') {
      this.logger.warn(
        "The strength-meter property is enabled, but type isn't password. Please, remove strength-meter property.",
      );
    }

    if (this.suggestions && this.type !== 'password') {
      this.logger.warn(
        "The suggestions property is enabled, but type isn't password. Please, remove suggestions this property.",
      );
    }

    if (!this.label || this.label?.length === 0) {
      this.logger.warn(
        `Label is required to ensure accessibility. Please, define a label for <it-input name="${this.name}" id="${this.id}" ... /> . Set attribute label-hidden="true" if you don't want to show label.`,
      );
    }
  }

  override _handleInput(e: Event) {
    this.value = this.inputElement.value;
    if (this.value === '00') {
      this.value = '0';
      this.inputElement.value = '0';
    }

    if (this.passwordStrengthMeter) {
      this._checkPasswordStrength(this.inputElement.value);
    }

    super._handleInput(e);
  }

  private _togglePasswordVisibility() {
    this._passwordVisible = !this._passwordVisible;
    if (this.inputElement) {
      this.inputElement.type = this._passwordVisible ? 'text' : 'password';
    }
  }

  private _checkPasswordStrength(value: string) {
    this._score = calculateScore(value, this.minlength);
    this._updateStrengthInfos();
  }

  private _getPasswordConfig() {
    return {
      minimumLength: this.minlength,
      showHidePassword: this.$t('showHidePassword'),
      shortPass: this.$t('shortPass'),
      badPass: this.$t('badPass'),
      goodPass: this.$t('goodPass'),
      strongPass: this.$t('strongPass'),
      ariaLabelPasswordMeter: this.$t('ariaLabelPasswordMeter'),
      suggestionsLabel: this.$t('passwordSuggestionsLabel'),
      suggestionLength: this.$t('passwordSuggestionLength'),
      suggestionUppercase: this.$t('passwordSuggestionUppercase'),
      suggestionLowercase: this.$t('passwordSuggestionLowercase'),
      suggestionNumber: this.$t('passwordSuggestionNumber'),
      suggestionSpecial: this.$t('passwordSuggestionSpecial'),
      suggestionFollowed: this.$t('passwordSuggestionFollowed'),
      suggestionFollowedPlural: this.$t('passwordSuggestionFollowedPlural'),
      suggestionOf: this.$t('passwordSuggestionOf'),
    };
  }

  private _updateStrengthInfos() {
    let text = scoreText(this._score, {
      shortPass: this.$t('shortPass'),
      badPass: this.$t('badPass'),
      goodPass: this.$t('goodPass'),
      strongPass: this.$t('strongPass'),
    });

    if (suggestionsConfig) {
      const { completedCount, totalCount } = calcCompletedSuggestions(
        suggestionsConfig,
        this.value,
        this._getPasswordConfig(),
      );
      const suggestionOfText =
        completedCount === 1 ? this.$t('passwordSuggestionFollowed') : this.$t('passwordSuggestionFollowedPlural');

      text += ` ${completedCount} ${this.$t('passwordSuggestionOf')} ${totalCount} ${suggestionOfText}.`;
    }
    this._strengthInfos = text;
  }

  private static _cleanFloat(num: number) {
    return parseFloat(num.toPrecision(15));
  }

  private _inputNumberIncDec(v: number) {
    const step = typeof this.step === 'number' ? this.step : Number(this.step) || 1;

    const value = typeof this.value === 'number' ? this.value : Number(this.value) || 0;
    const min = typeof this.min === 'number' ? this.min : Number(this.min);
    const max = typeof this.max === 'number' ? this.max : Number(this.max);

    const _v = v * step;

    const newValue = ItInput._cleanFloat(value + _v);

    if (newValue > max || newValue < min) {
      // non fare nulla
    } else {
      const _value = newValue.toString();
      this.value = _value;
      this.inputElement.dispatchEvent(new Event('blur', { bubbles: true }));
      this.inputElement.dispatchEvent(new Event('change', { bubbles: true }));
      const liveRegion = this.shadowRoot?.querySelector(`#${this._id}-live-region`);
      if (liveRegion) {
        liveRegion.textContent = `${_value}`;
      }
    }
  }

  private _renderTogglePasswordButton() {
    // Solo se type=password
    if (this.type === 'password') {
      return html`
        <button
          type="button"
          class="password-icon btn"
          role="switch"
          aria-checked="${this._passwordVisible}"
          @click="${this._togglePasswordVisibility}"
          part="focusable"
        >
          <span class="visually-hidden">${this.$t('showHidePassword')}</span>
          <it-icon
            name="${this._passwordVisible ? 'it-password-visible' : 'it-password-invisible'}"
            size="sm"
          ></it-icon>
        </button>
      `;
    }
    return nothing;
  }

  private _renderSuggestions() {
    return this.suggestions
      ? html`<div class="strength-meter-suggestions small form-text text-muted">
          <label class="visually-hidden" for="suggestions">${this.$t('passwordSuggestionsLabel')}</label>
          <div class="password-suggestions">
            ${suggestionsConfig.map((sugg: Suggestion) => {
              const isMet = sugg.test(this.value, this._getPasswordConfig());
              return html`
                <div class="suggestion">
                  ${
                    isMet
                      ? html` <svg
                          class="icon icon-xs me-1"
                          aria-label="${this.$t('passwordSuggestionMetLabel')}"
                          viewBox="0 0 24 24"
                          style="width: 1em; height: 1em;"
                        >
                          <path d="M9.6 16.9 4 11.4l.8-.7 4.8 4.8 8.5-8.4.7.7-9.2 9.1z"></path>
                        </svg>`
                      : nothing
                  }
                  <span>${sugg.text(this._getPasswordConfig())}</span>
                </div>
              `;
            })}
          </div>
        </div>`
      : nothing;
  }

  private _renderpasswordStrengthMeter() {
    if (this.type === 'password' && this.passwordStrengthMeter) {
      const perc = this._score < 0 ? 0 : this._score;
      const color = this.value?.length === 0 ? 'muted' : scoreColor(this._score);
      return html`<div class="password-strength-meter">
        ${this._renderSuggestions()}

        <p
          id=${`strengthMeterInfo_${this._id}`}
          class="${`strength-meter-info small form-text pt-0 text-${color}`}"
          aria-live="polite"
        >
          ${this._strengthInfos}
        </p>
        <div class="password-meter progress rounded-0 position-absolute">
          <div
            class="${this.composeClass('progress-bar', `bg-${color}`)}"
            style="width: ${perc}%"
            role="progressbar"
            aria-valuenow="${perc}"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="${this.$t('ariaLabelPasswordMeter')}"
          >
            <div class="row position-absolute w-100 m-0">
              <div class="col-3 border-start border-end border-white"></div>
              <div class="col-3 border-start border-end border-white"></div>
              <div class="col-3 border-start border-end border-white"></div>
              <div class="col-3 border-start border-end border-white"></div>
            </div>
          </div>
        </div>
      </div>`;
    }
    return nothing;
  }

  // -1 means no limit: written in the HTML it is not valid, and Safari no longer fills in a saved login
  // eslint-disable-next-line class-methods-use-this
  private _limit(length?: number): number | undefined {
    return length !== undefined && length >= 0 ? length : undefined;
  }

  // A native field takes autocomplete="off" from its form: the inner one, in the shadow DOM, cannot see it
  private get _autocomplete(): AutoFill | undefined {
    const formIsOff = this.getForm()?.getAttribute('autocomplete')?.toLowerCase() === 'off';
    return (this.autocomplete || (formIsOff ? 'off' : undefined)) as AutoFill | undefined;
  }

  private _renderInput(supportTextId: string, invalid: boolean, validityMessage: string, showValidation: boolean) {
    const ariaDescribedBy = this.composeClass(
      this.supportText?.length > 0 ? supportTextId : '',
      this.passwordStrengthMeter ? `strengthMeterInfo_${this._id}` : '',
      this._ariaAttributes['aria-describedby']?.length > 0 ? this._ariaAttributes['aria-describedby'] : '',
      showValidation && validityMessage?.length > 0 ? `invalid-feedback-${this._id}` : '',
    );

    const inputClasses = this.composeClass(
      'it-form__control',
      this.plaintext ? 'form-control-plaintext' : 'form-control',
      this.size ? `form-control-${this.size}` : '',
      showValidation && invalid ? 'is-invalid' : '',
      showValidation && !invalid && !this.readonly ? 'is-valid' : '',
    );

    let inputRender;

    if (this.type === 'textarea') {
      inputRender = html`
        <textarea
          part="textarea focusable"
          ${setAttributes(this._ariaAttributes)}
          aria-describedby=${ifDefined(ariaDescribedBy || undefined)}
          aria-invalid=${ifDefined(invalid ? 'true' : undefined)}
          @input="${this._handleInput}"
          @blur=${this._handleBlur}
          @focus=${this._handleFocus}
          @click=${this._handleClick}
          @change=${this._handleChange}
          @invalid=${this._handleInvalid}
          id="${this._id}"
          name="${this.name}"
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          minlength=${ifDefined(this._limit(this.minlength))}
          maxlength=${ifDefined(this._limit(this.maxlength))}
          autocomplete=${ifDefined(this._autocomplete)}
          pattern=${ifDefined(this.pattern)}
          ?formNoValidate=${this.customValidation}
          .value="${live(this.value)}"
          placeholder=${ifDefined(this.placeholder || undefined)}
          class="${inputClasses}"
        ></textarea>
      `;
    } else {
      let style = null;
      if (this.type === 'number' && this.adaptive) {
        style = `width: calc(${this.value.toString().length}ch + 70px);`;
      }
      inputRender = html`
        <input
          part="input focusable"
          ${setAttributes(this._ariaAttributes)}
          aria-describedby=${ifDefined(ariaDescribedBy || undefined)}
          aria-invalid=${ifDefined(invalid ? 'true' : undefined)}
          @input="${this._handleInput}"
          @blur=${this._handleBlur}
          @focus=${this._handleFocus}
          @click=${this._handleClick}
          @change=${this._handleChange}
          @invalid=${this._handleInvalid}
          type="${this.type}"
          id="${this._id}"
          name="${this.name}"
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          minlength=${ifDefined(this._limit(this.minlength))}
          maxlength=${ifDefined(this._limit(this.maxlength))}
          min=${ifDefined(this.min)}
          max=${ifDefined(this.max)}
          step=${ifDefined(this.step as number)}
          autocomplete=${ifDefined(this._autocomplete)}
          pattern=${ifDefined(this.pattern)}
          ?formNoValidate=${this.customValidation}
          .value="${live(this.value)}"
          placeholder=${ifDefined(this.placeholder || undefined)}
          class="${inputClasses}"
          style=${ifDefined(style)}
        />${this._renderTogglePasswordButton()}
      `;
    }

    return inputRender;
  }

  // Render the UI as a function of component state
  override render() {
    const supportTextId = `${this._id}-support-text`;

    const supportTextRender = html` ${when(
      this.supportText,
      () => html` <small class="form-text" id="${supportTextId}">${this.supportText}</small> `,
    )}`;

    const showValidation = this.formControlController.submittedOnce || this.customValidation; // true; // this._touched || this.customValidation;
    const validityMessage = (showValidation ? this.validationMessage : '') ?? '';
    const invalid =
      validityMessage?.length > 0 || (!this.customValidation && this.inputElement?.checkValidity() === false);

    const validityMessageRender = html`<div
      role="alert"
      id="invalid-feedback-${this._id}"
      class="form-feedback text-danger"
      ?hidden=${!(validityMessage?.length > 0)}
    >
      <span class="visually-hidden">${this.label}: </span>${validityMessage}
    </div>`;

    return html`
      <div class="form-group" part="input-wrapper">
        <label
          for="${ifDefined(this._id || undefined)}"
          part="label"
          class="${this.composeClass('active', this.labelHidden ? 'visually-hidden' : '')}"
          ><slot name="label"></slot
        ></label>

        ${when(
          this.slotted || this.type === 'number',
          () =>
            html`<div
                class="${this.composeClass(
                  'input-group ',
                  this.type === 'number' ? 'input-number' : '',
                  this.type === 'number' && this.adaptive ? 'input-number-adaptive' : '',
                  this.disabled ? 'disabled' : '',
                  this.readonly ? 'readonly' : '',
                )}"
              >
                ${when(
                  this._slotPrepend,
                  () =>
                    html` <span class="input-group-text">
                      <slot name="prepend" @slotchange=${() => this.requestUpdate()}></slot
                    ></span>`,
                )}
                ${this._renderInput(supportTextId, invalid, validityMessage, showValidation)}
                ${when(
                  this.type === 'number',
                  () =>
                    html`<span class="input-group-text align-buttons flex-column">
                      <button
                        class="input-number-add"
                        @click=${() => this._inputNumberIncDec(+1)}
                        ?disabled=${this.disabled || this.readonly}
                      >
                        <span class="visually-hidden">${this.$t('increaseValue')}</span>
                      </button>
                      <button
                        class="input-number-sub"
                        @click=${() => this._inputNumberIncDec(-1)}
                        ?disabled=${this.disabled || this.readonly}
                      >
                        <span class="visually-hidden">${this.$t('decreaseValue')}</span>
                      </button>
                      <div aria-live="polite" class="visually-hidden" id="${this._id}-live-region"></div>
                    </span>`,
                )}
                ${when(
                  this._slotAppend,
                  () =>
                    html` <div class="input-group-append">
                      <slot name="append" @slotchange=${() => this.requestUpdate()}></slot>
                    </div>`,
                )}
              </div>
              ${validityMessageRender} ${supportTextRender} ${this._renderpasswordStrengthMeter()}`,
          () =>
            html` ${this._renderInput(supportTextId, invalid, validityMessage, showValidation)} ${validityMessageRender}
            ${supportTextRender} ${this._renderpasswordStrengthMeter()}`,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'it-input': ItInput;
  }
}
