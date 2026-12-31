import '@italia/input';
import { aTimeout, expect, fixture, html } from '@open-wc/testing';

import { type ItInput } from '@italia/input';

describe('<it-input> form reset', () => {
  // Il reset riporta al valore iniziale, come un campo nativo (#649)
  it('should go back to the initial value on form reset', async () => {
    const form = await fixture<HTMLFormElement>(html`
      <form>
        <it-input name="pieno" value="iniziale"><span slot="label">Pieno</span></it-input>
        <it-input name="vuoto"><span slot="label">Vuoto</span></it-input>
        <it-input name="testo" type="textarea" value="testo"><span slot="label">Testo</span></it-input>
      </form>
    `);
    const fields = [...form.querySelectorAll('it-input')] as ItInput[];
    for (const field of fields) field.value = 'modificato';
    await Promise.all(fields.map((f) => f.updateComplete));

    form.reset();
    await Promise.all(fields.map((f) => f.updateComplete));
    expect(fields.map((f) => f.value)).to.deep.equal(['iniziale', '', 'testo']);
    expect(fields[0].shadowRoot!.querySelector('input')!.value).to.equal('iniziale');
  });

  // L'errore di prima del reset non deve bloccare l'invio del valore iniziale, che è valido
  it('should let a valid initial value go after a reset', async () => {
    const form = await fixture<HTMLFormElement>(html`
      <form>
        <it-input name="nome" value="iniziale" required><span slot="label">Nome</span></it-input>
      </form>
    `);
    const el = form.querySelector('it-input')!;
    let blocked: boolean | undefined;
    form.addEventListener('submit', (e) => {
      blocked = e.defaultPrevented;
      e.preventDefault();
    });
    el.inputElement.value = '';
    el.inputElement.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    el.inputElement.dispatchEvent(new Event('blur'));
    await el.updateComplete;
    expect(form.checkValidity()).to.equal(false);

    form.reset();
    await el.updateComplete;
    await aTimeout(0);
    expect(el.inputElement.hasAttribute('aria-invalid')).to.equal(false);
    form.requestSubmit();
    expect(blocked).to.equal(false);
  });

  it('should restore the first value, not one set right after the first render', async () => {
    const form = await fixture<HTMLFormElement>(html`<form></form>`);
    form.innerHTML = '<it-input name="nome" value="iniziale"><span slot="label">Nome</span></it-input>';
    const el = form.querySelector('it-input')!;
    await el.updateComplete;
    el.value = 'bozza';
    await el.updateComplete;
    form.reset();
    expect(el.value).to.equal('iniziale');
  });
});
