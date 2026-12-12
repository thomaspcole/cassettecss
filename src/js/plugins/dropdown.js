import { Component } from '../util.js'

export class Dropdown extends Component {
  static key = '_fwDropdown'
  static selector = '[data-fw-component="dropdown"]'

  constructor(el) {
    super(el)
    this.toggle = el.querySelector('.dropdown-toggle')
    this.menu = el.querySelector('.dropdown-menu')
    this.chevron = el.querySelector('.dropdown-chevron')
    this._isOpen = false
    if (!this.toggle || !this.menu) return

    this.toggle.setAttribute('aria-expanded', 'false')
    this.listen(this.toggle, 'click', () => {
      this._isOpen ? this.hide() : this.show()
    })
    // Close when a menu item is selected
    this.listen(this.menu, 'click', (e) => {
      const item = e.target.closest('.dropdown-item')
      if (item && !item.classList.contains('is-disabled')) this.hide()
    })
  }

  show() {
    if (this._isOpen) return
    this._isOpen = true
    this.menu.style.display = 'block'
    this.chevron?.classList.add('is-open')
    this.toggle.setAttribute('aria-expanded', 'true')

    // Listeners that only live while open. Capture phase: the click that
    // opened the menu has already passed `document`, so it can't close it.
    this._openAc = new AbortController()
    const { signal } = this._openAc
    document.addEventListener('click', (e) => {
      if (!this.el.contains(e.target)) this.hide()
    }, { capture: true, signal })
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { this.hide(); this.toggle.focus() }
    }, { signal })

    this.emit('dropdown:show')
  }

  hide() {
    if (!this._isOpen) return
    this._isOpen = false
    this.menu.style.display = 'none'
    this.chevron?.classList.remove('is-open')
    this.toggle.setAttribute('aria-expanded', 'false')
    this._openAc.abort()
    this.emit('dropdown:hide')
  }

  destroy() {
    this.hide()
    super.destroy()
  }
}
