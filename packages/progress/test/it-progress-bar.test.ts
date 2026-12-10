import { fixture, html, expect } from '@open-wc/testing';
import '@italia/progress';
import type { ItProgress } from '../src/index.js';

describe('it-progress (bar)', () => {
  it('renders progress bar', async () => {
    const el = await fixture<ItProgress>(html`<it-progress type="bar" value="50"></it-progress>`);
    const bar = el.shadowRoot?.querySelector('.progress-bar') as HTMLElement;

    expect(bar).to.exist;
    expect(bar.getAttribute('aria-valuenow')).to.equal('50');
  });

  it('renders indeterminate variant', async () => {
    const el = await fixture<ItProgress>(html`<it-progress type="bar" indeterminate></it-progress>`);
    const wrapper = el.shadowRoot?.querySelector('.progress') as HTMLElement;

    expect(wrapper.classList.contains('progress-indeterminate')).to.equal(true);
  });

  it('renders the semantic colors with the background utilities', async () => {
    const el = await fixture<ItProgress>(html`<it-progress type="bar" value="50" color="success"></it-progress>`);
    const bar = el.shadowRoot?.querySelector('.progress-bar') as HTMLElement;

    expect(bar.classList.contains('bg-success')).to.equal(true);
  });

  it('renders info with the secondary background, which has the same color', async () => {
    const el = await fixture<ItProgress>(html`<it-progress type="bar" value="50" color="info"></it-progress>`);
    const bar = el.shadowRoot?.querySelector('.progress-bar') as HTMLElement;

    expect(bar.classList.contains('bg-secondary')).to.equal(true);
    expect(bar.classList.contains('bg-info')).to.equal(false);
  });
});
