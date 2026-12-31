import '@italia/input';
import { expect, fixture, html } from '@open-wc/testing';

import { type ItInput } from '@italia/input';

describe('<it-input> value attribute', () => {
  // Quello che si digita non deve finire nell'HTML della pagina (#645)
  (['text', 'email', 'password', 'tel', 'textarea'] as const).forEach((type) => {
    it(`should not expose the typed value in the HTML (${type})`, async () => {
      const el = await fixture<ItInput>(
        html`<it-input type=${type} value="iniziale" name="test"><span slot="label">Test</span></it-input>`,
      );
      const field = el.shadowRoot!.querySelector<HTMLInputElement>('input, textarea')!;
      field.value = 'digitato';
      field.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      await el.updateComplete;

      expect(el.value).to.equal('digitato');
      expect(el.getAttribute('value')).to.equal('iniziale');
      expect(el.outerHTML).to.not.contain('digitato');
    });
  });
});
