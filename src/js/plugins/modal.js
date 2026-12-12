import { $$, Component } from '../util.js'

export class Modal extends Component {
  static key = '_fwModal'
  static selector = '[data-fw-component="modal"]'
  static defaults = { keyboard: true }

  constructor(el, options = {}) {
    super(el)
    this.options = { ...Modal.defaults, ...options }
    this._isOpen = false

    this.bindTriggers('modal', () => this.show())
    $$('[data-fw-dismiss="modal"]', el).forEach(btn => {
      this.listen(btn, 'click', () => this.hide())
    })
    // Click on the backdrop itself (not the dialog) closes
    this.listen(el, 'click', (e) => {
      if (e.target === el) this.hide()
    })
  }

  show() {
    if (this._isOpen) return
    this._isOpen = true
    this.el.style.display = 'flex'
    document.body.style.overflow = 'hidden'
    if (this.options.keyboard) {
      this._openAc = new AbortController()
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.hide()
      }, { signal: this._openAc.signal })
    }
    this.emit('modal:show')
  }

  hide() {
    if (!this._isOpen) return
    this._isOpen = false
    this.el.style.display = 'none'
    document.body.style.overflow = ''
    this._openAc?.abort()
    this.emit('modal:hide')
  }

  destroy() {
    this.hide()
    super.destroy()
  }
}
