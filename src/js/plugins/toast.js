import { Component } from '../util.js'

export class Toast extends Component {
  static key = '_fwToast'
  static selector = '[data-fw-component="toast"]'
  static defaults = { duration: 4000 }

  constructor(el, options = {}) {
    super(el)
    const { fwDuration } = el.dataset
    this.options = {
      ...Toast.defaults,
      ...(fwDuration !== undefined && { duration: Number(fwDuration) }),
      ...options,
    }
    this._timer = null

    this.bindTriggers('toast', () => this.show())
    const dismiss = el.querySelector('[data-fw-dismiss="toast"]')
    if (dismiss) this.listen(dismiss, 'click', () => this.hide())
  }

  show() {
    // Re-showing restarts the countdown instead of stacking timers
    clearTimeout(this._timer)
    this.el.style.display = 'flex'
    if (this.options.duration > 0) {
      this._timer = setTimeout(() => this.hide(), this.options.duration)
    }
    this.emit('toast:show')
  }

  hide() {
    clearTimeout(this._timer)
    this._timer = null
    this.el.style.display = 'none'
    this.emit('toast:hide')
  }

  destroy() {
    clearTimeout(this._timer)
    super.destroy()
  }
}
