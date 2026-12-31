import '@italia/input';
import '@italia/button';
import { aTimeout, expect, fixture, html } from '@open-wc/testing';
import type { TemplateResult } from 'lit';

// Invio in un it-input invia il form come in un campo nativo (#649)
const field = (name = 'a', type = 'text') =>
  html`<it-input name=${name} type=${type as any}><span slot="label">${name}</span></it-input>`;

const pressEnter = async (content: TemplateResult, init?: KeyboardEventInit, cancelOn?: 'keydown' | 'keypress') => {
  const form = await fixture<HTMLFormElement>(html`<form>${content}</form>`);
  const submitters: (string | undefined)[] = [];
  form.addEventListener('submit', (e) => {
    if (!e.defaultPrevented) submitters.push((e.submitter as HTMLButtonElement | null)?.name);
    e.preventDefault();
  });
  const host = form.querySelector('it-input')!;
  if (cancelOn) form.addEventListener(cancelOn, (e) => e.preventDefault());
  // Like the browser: keypress follows keydown only if nobody cancels it
  const press = (type: string) =>
    host
      .shadowRoot!.querySelector('input, textarea')!
      .dispatchEvent(
        new KeyboardEvent(type, { key: 'Enter', bubbles: true, composed: true, cancelable: true, ...init }),
      );
  if (press('keydown')) press('keypress');
  await aTimeout(20);
  return submitters;
};

describe('<it-input> Enter key', () => {
  it('submits through the submit button of the form', async () => {
    expect(await pressEnter(html`${field()}<button name="invia">Invia</button>`)).to.deep.equal(['invia']);
  });

  it('submits through it-button', async () => {
    expect(await pressEnter(html`${field()}<it-button type="submit">Invia</it-button>`)).to.have.length(1);
  });

  it('does not submit when the submit button is disabled', async () => {
    expect(await pressEnter(html`${field()}<button disabled>Invia</button>`)).to.have.length(0);
    expect(await pressEnter(html`${field()}<it-button type="submit" disabled>Invia</it-button>`)).to.have.length(0);
  });

  it('without a submit button, submits only if it is the only text field', async () => {
    expect(await pressEnter(field())).to.have.length(1);
    expect(await pressEnter(html`${field()}${field('b')}`)).to.have.length(0);
    expect(await pressEnter(html`${field()}<it-autocomplete name="b"></it-autocomplete>`)).to.have.length(0);
  });

  it('does not submit from a textarea, with a modifier key or while composing text', async () => {
    const button = html`<button>Invia</button>`;
    expect(await pressEnter(html`${field('a', 'textarea')}${button}`)).to.have.length(0);
    expect(await pressEnter(html`${field()}${button}`, { shiftKey: true })).to.have.length(0);
    expect(await pressEnter(html`${field()}${button}`, { isComposing: true })).to.have.length(0);
    expect(await pressEnter(html`${field()}${button}`, { keyCode: 229 })).to.have.length(0);
  });

  it('does not submit when the page cancels the key', async () => {
    const content = html`${field()}<button>Invia</button>`;
    expect(await pressEnter(content, {}, 'keydown')).to.have.length(0);
    expect(await pressEnter(content, {}, 'keypress')).to.have.length(0);
  });

  it('does not submit an invalid form', async () => {
    const content = html`<it-input name="a" required><span slot="label">a</span></it-input
      ><button>Invia</button>`;
    expect(await pressEnter(content)).to.have.length(0);
  });

  it('submits through an image button', async () => {
    const content = html`${field()}${field('b')}<input type="image" name="invia" alt="Invia" />`;
    expect(await pressEnter(content)).to.deep.equal(['invia']);
  });

  it('does not submit the old form after being moved out of it', async () => {
    const box = await fixture<HTMLDivElement>(
      html`<div>
        <form>${field()}${field('b')}<button>Invia</button></form>
      </div>`,
    );
    let submits = 0;
    box.querySelector('form')!.addEventListener('submit', (e) => {
      submits += 1;
      e.preventDefault();
    });
    const moved = box.querySelector('it-input')!;
    box.append(moved);
    await moved.updateComplete;
    moved.inputElement.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', bubbles: true, composed: true }));
    await aTimeout(20);
    expect(submits).to.equal(0);
  });
});
