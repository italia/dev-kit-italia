/// <reference types="mocha"/>

import { fixture, html, expect, oneEvent, aTimeout } from '@open-wc/testing';
import '@italia/button';
import '@italia/dropdown';
import '@italia/popover';
import type { ItDropdown } from '@italia/dropdown';

const getTrigger = (el: ItDropdown) => el.shadowRoot!.querySelector('it-button')!.shadowRoot!.querySelector('button')!;

const getMenu = (el: ItDropdown) => el.shadowRoot!.querySelector('.dropdown-menu')!;

// slotchange is async: wait for it, then for the dropdown and its trigger to render
const settle = async (el: ItDropdown) => {
  await aTimeout(0);
  await el.updateComplete;
  await (el.shadowRoot!.querySelector('it-button') as HTMLElement & { updateComplete: Promise<boolean> })
    .updateComplete;
};

describe('<it-dropdown>', () => {
  describe('Accessibility', () => {
    it('is accessible', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Apri menu">
          <it-dropdown-item href="#">Azione 1</it-dropdown-item>
          <it-dropdown-item href="#">Azione 2</it-dropdown-item>
          <it-dropdown-item href="#">Azione 3</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;
      await expect(el).to.be.accessible();
    });

    it('has correct aria attributes', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu">
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;

      const button = el.shadowRoot!.querySelector('it-button')!.shadowRoot!.querySelector('button')!;
      expect(button.getAttribute('aria-haspopup')).to.equal('false');
      expect(button.getAttribute('aria-expanded')).to.equal('false');

      // a short list of links: no group, the list is enough
      const menu = el.shadowRoot!.querySelector('.dropdown-menu')!;
      expect(menu.hasAttribute('role')).to.be.false;
      expect(menu.hasAttribute('aria-labelledby')).to.be.false;
    });

    it('keeps aria-haspopup false after being disabled and enabled again', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu">
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);
      el.disabled = true;
      await settle(el);
      // it-popover drops aria-haspopup from a disabled trigger when it updates
      el.alignment = 'top-start';
      await settle(el);
      el.disabled = false;
      await settle(el);
      el.alignment = 'bottom-start';
      await settle(el);

      expect(getTrigger(el).getAttribute('aria-haspopup')).to.equal('false');
    });

    it('makes the menu a group named by the trigger when the header slot is filled', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu">
          <h4 slot="header" class="link-list-heading dropdown-header">Intestazione</h4>
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);

      const menu = getMenu(el);
      expect(menu.getAttribute('role')).to.equal('group');
      expect(menu.getAttribute('aria-labelledby')).to.equal(getTrigger(el).getAttribute('id'));
      expect(getTrigger(el).getAttribute('aria-haspopup')).to.equal('false');
      await expect(el).to.be.accessible();
    });

    it('adds and removes the group when the header appears and disappears', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu">
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);
      expect(getMenu(el).hasAttribute('role')).to.be.false;

      const header = document.createElement('h4');
      header.slot = 'header';
      header.textContent = 'Intestazione';
      el.prepend(header);
      await settle(el);
      expect(getMenu(el).getAttribute('role')).to.equal('group');
      expect(getMenu(el).getAttribute('aria-labelledby')).to.equal(getTrigger(el).getAttribute('id'));

      header.remove();
      await settle(el);
      expect(getMenu(el).hasAttribute('role')).to.be.false;
      expect(getMenu(el).hasAttribute('aria-labelledby')).to.be.false;
    });

    it('makes the menu a group with it-menu-group and drops it without', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu" it-menu-group>
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);
      expect(getMenu(el).getAttribute('role')).to.equal('group');
      expect(getMenu(el).getAttribute('aria-labelledby')).to.equal(getTrigger(el).getAttribute('id'));

      el.removeAttribute('it-menu-group');
      await settle(el);
      expect(getMenu(el).hasAttribute('role')).to.be.false;
      expect(getMenu(el).hasAttribute('aria-labelledby')).to.be.false;
    });

    it('keeps the menu role, aria-haspopup and the name on the menu with it-role="menu"', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Modifica" it-role="menu">
          <h4 slot="header" class="link-list-heading dropdown-header">Intestazione</h4>
          <it-dropdown-item>Copia</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);

      expect(getTrigger(el).getAttribute('aria-haspopup')).to.equal('menu');
      const menu = getMenu(el);
      expect(menu.hasAttribute('role')).to.be.false;
      expect(menu.hasAttribute('aria-labelledby')).to.be.false;
      const list = el.shadowRoot!.querySelector('ul.link-list')!;
      expect(list.getAttribute('role')).to.equal('menu');
      expect(list.getAttribute('aria-labelledby')).to.equal(getTrigger(el).getAttribute('id'));
    });

    it('does not name the list of links', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Servizi" it-menu-group>
          <it-dropdown-item href="#">Anagrafe</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);

      const list = el.shadowRoot!.querySelector('ul.link-list')!;
      expect(list.getAttribute('role')).to.equal('list');
      expect(list.hasAttribute('aria-labelledby')).to.be.false;
    });

    it('sets correct role attributes based on role property', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown it-role="tree" label="Test menu">
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;

      const list = el.shadowRoot!.querySelector('ul.link-list')!;
      expect(list.getAttribute('role')).to.equal('tree');
    });
  });

  describe('Basic functionality', () => {
    it('renders with custom label', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown label="Custom Menu"></it-dropdown>`);
      await el.updateComplete;

      const button = el.shadowRoot!.querySelector('it-button')!;
      expect(button.textContent?.trim()).to.include('Custom Menu');
    });

    it('renders dropdown items', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu">
          <it-dropdown-item href="#">Azione 1</it-dropdown-item>
          <it-dropdown-item href="#">Azione 2</it-dropdown-item>
          <it-dropdown-item href="#">Azione 3</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;

      const items = el.querySelectorAll('it-dropdown-item');
      expect(items.length).to.equal(3);
    });
  });

  describe('Popover behavior', () => {
    it('toggles popover on trigger click and updates aria-expanded', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Test menu">
          <it-dropdown-item href="#">Azione 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;

      const button = el.shadowRoot!.querySelector('it-button')!.shadowRoot!.querySelector('button')!;
      const menu = el.shadowRoot!.querySelector('.dropdown-menu')!;

      // Initially closed
      expect(button.getAttribute('aria-expanded')).to.equal('false');
      expect(menu.classList.contains('show')).to.be.false;

      // Open popover
      button.click();
      await oneEvent(el.shadowRoot!.querySelector('it-popover')!, 'it-popover-open');

      expect(button.getAttribute('aria-expanded')).to.equal('true');
      expect(menu.classList.contains('show')).to.be.true;

      // Close popover
      button.click();
      await oneEvent(el.shadowRoot!.querySelector('it-popover')!, 'it-popover-close');

      expect(button.getAttribute('aria-expanded')).to.equal('false');
      expect(menu.classList.contains('show')).to.be.false;
    });

    it('does not open popover when disabled', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown disabled label="Test menu">
          <it-dropdown-item href="#">Azione 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;

      const button = el.shadowRoot!.querySelector('it-button')!.shadowRoot!.querySelector('button')!;
      const menu = el.shadowRoot!.querySelector('.dropdown-menu')!;

      expect(button.hasAttribute('aria-disabled')).to.be.true;

      button.click();
      await el.updateComplete;

      expect(button.getAttribute('aria-expanded')).to.be.null;
      expect(menu.classList.contains('show')).to.be.false;
    });
  });

  describe('Button variants', () => {
    it('applies primary variant by default', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown label="Test menu"></it-dropdown>`);
      await el.updateComplete;

      const button = el.shadowRoot!.querySelector('it-button')!;
      expect(button.getAttribute('variant')).to.equal('primary');
    });

    it('applies different variants correctly', async () => {
      const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'light'];

      for (const variant of variants) {
        // eslint-disable-next-line no-await-in-loop
        const el = await fixture<ItDropdown>(html`<it-dropdown variant="${variant}" label="Test menu"></it-dropdown>`);
        // eslint-disable-next-line no-await-in-loop
        await el.updateComplete;

        const button = el.shadowRoot!.querySelector('it-button')!;
        expect(button.getAttribute('variant')).to.equal(variant);
      }
    });

    it('applies different sizes correctly', async () => {
      const sizes = ['sm', 'lg'];

      for (const size of sizes) {
        // eslint-disable-next-line no-await-in-loop
        const el = await fixture<ItDropdown>(html`<it-dropdown size="${size}"></it-dropdown>`);
        // eslint-disable-next-line no-await-in-loop
        await el.updateComplete;

        const button = el.shadowRoot!.querySelector('it-button')!;
        expect(button.getAttribute('size')).to.equal(size);
      }
    });
  });

  describe('Icon rendering', () => {
    it('shows expand icon when closed', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown></it-dropdown>`);
      await el.updateComplete;

      const icon = el.shadowRoot!.querySelector('it-icon')!;
      expect(icon.getAttribute('name')).to.equal('it-expand');
    });
  });

  describe('Dropdown menu styling', () => {
    it('applies dark class when dark property is true', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown dark></it-dropdown>`);
      await el.updateComplete;

      const menu = el.shadowRoot!.querySelector('.dropdown-menu')!;
      expect(menu.classList.contains('dark')).to.be.true;
    });

    it('applies full-width class when fullWidth property is true', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown full-width></it-dropdown>`);
      await el.updateComplete;

      const menu = el.shadowRoot!.querySelector('.dropdown-menu')!;
      expect(menu.classList.contains('full-width')).to.be.true;
    });

    it('does not set aria-orientation on the list role, also with full-width', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Apri menu" full-width>
          <it-dropdown-item href="#">Azione 1</it-dropdown-item>
          <it-dropdown-item href="#">Azione 2</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);

      const list = el.shadowRoot!.querySelector('ul')!;
      expect(list.getAttribute('role')).to.equal('list');
      expect(list.hasAttribute('aria-orientation')).to.be.false;
      await expect(el).to.be.accessible();
    });

    it('sets aria-orientation horizontal on a menu only with full-width', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown label="Modifica" it-role="menu">
          <it-dropdown-item>Copia</it-dropdown-item>
          <it-dropdown-item>Incolla</it-dropdown-item>
        </it-dropdown>`,
      );
      await settle(el);
      const list = el.shadowRoot!.querySelector('ul')!;
      expect(list.hasAttribute('aria-orientation')).to.be.false;

      el.fullWidth = true;
      await settle(el);
      expect(list.getAttribute('aria-orientation')).to.equal('horizontal');
    });

    it('applies show class when popover is open', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown></it-dropdown>`);
      await el.updateComplete;

      const button = el.shadowRoot!.querySelector('it-button')!;
      const menu = el.shadowRoot!.querySelector('.dropdown-menu')!;

      expect(menu.classList.contains('show')).to.be.false;

      button.click();
      await oneEvent(el.shadowRoot!.querySelector('it-popover')!, 'it-popover-open');

      expect(menu.classList.contains('show')).to.be.true;
    });
  });

  describe('Popover placement', () => {
    it('sets correct popover placement based on alignment', async () => {
      const alignments = [
        'top',
        'right',
        'bottom',
        'left',
        'top-start',
        'top-end',
        'right-start',
        'right-end',
        'bottom-start',
        'bottom-end',
        'left-start',
        'left-end',
      ];

      for (const alignment of alignments) {
        // eslint-disable-next-line no-await-in-loop
        const el = await fixture<ItDropdown>(html`<it-dropdown alignment="${alignment}"></it-dropdown>`);
        // eslint-disable-next-line no-await-in-loop
        await el.updateComplete;

        const popover = el.shadowRoot!.querySelector('it-popover')!;
        expect(popover.getAttribute('placement')).to.equal(alignment);
      }
    });

    it('uses default alignment when not specified', async () => {
      const el = await fixture<ItDropdown>(html`<it-dropdown></it-dropdown>`);
      await el.updateComplete;

      const popover = el.shadowRoot!.querySelector('it-popover')!;
      expect(popover.getAttribute('placement')).to.equal('bottom-start');
    });
  });

  describe('Header slot', () => {
    it('renders header content in header slot', async () => {
      const el = await fixture<ItDropdown>(
        html`<it-dropdown>
          <h4 slot="header" class="dropdown-header">Test Header</h4>
          <it-dropdown-item href="#">Item 1</it-dropdown-item>
        </it-dropdown>`,
      );
      await el.updateComplete;

      const headerSlot = el.shadowRoot!.querySelector('slot[name="header"]')!;
      expect(headerSlot).to.exist;
    });
  });
});
