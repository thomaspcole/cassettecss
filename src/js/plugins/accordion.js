import { $$, Component } from '../util.js'

export class Accordion extends Component {
  static key = '_fwAccordion'
  static selector = '[data-fw-component="accordion"]'

  constructor(el) {
    super(el)
    this.btn = el.querySelector('.accordion-btn')
    this.body = el.querySelector('.accordion-body')
    this.chevron = el.querySelector('.accordion-chevron')
    this._isOpen = false
    if (!this.btn || !this.body) return

    this._set(el.dataset.fwOpen === 'true')
    this.listen(this.btn, 'click', () => this.toggle())
  }

  _set(open) {
    this._isOpen = open
    for (const node of [this.el, this.btn, this.chevron]) node?.classList.toggle('is-open', open)
    this.btn.setAttribute('aria-expanded', String(open))
  }

  toggle() {
    this._isOpen ? this.close() : this.open()
  }

  open() {
    if (this._isOpen) return
    this._set(true)

    // Inside a [data-fw-accordion] group only one item stays open
    const group = this.el.closest('[data-fw-accordion]')
    if (group) {
      $$(Accordion.selector, group).forEach(item => {
        if (item !== this.el) Accordion.getInstance(item)?.close()
      })
    }
    this.emit('accordion:open')
  }

  close() {
    if (!this._isOpen) return
    this._set(false)
    this.emit('accordion:close')
  }
}
