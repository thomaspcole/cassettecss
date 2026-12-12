import { Component } from '../util.js'

export class CustomSelect extends Component {
  static key = '_fwCustomSelect'
  static selector = 'select[data-fw-component="custom-select"]'

  constructor(selectEl) {
    super(selectEl)
    this.select = selectEl
    this._isOpen = false
    this._focusedIndex = -1
    this._items = []
    this._build()
    this._bindEvents()
  }

  // ── DOM construction ──────────────────────────────────────────

  _build() {
    const sel = this.select

    this.wrapper = document.createElement('div')
    this.wrapper.className = 'custom-select'

    this.trigger = document.createElement('button')
    this.trigger.type = 'button'
    this.trigger.className = 'custom-select-trigger'
    this.trigger.setAttribute('aria-haspopup', 'listbox')
    this.trigger.setAttribute('aria-expanded', 'false')
    if (sel.disabled) {
      this.trigger.disabled = true
      this.wrapper.classList.add('is-disabled')
    }

    this._label = document.createElement('span')
    this.arrow = document.createElement('span')
    this.arrow.className = 'custom-select-arrow'
    this.trigger.append(this._label, this.arrow)

    this.list = document.createElement('ul')
    this.list.className = 'custom-select-list'
    this.list.setAttribute('role', 'listbox')

    this._buildOptions()

    this.wrapper.append(this.trigger, this.list)
    sel.after(this.wrapper)
    sel.hidden = true

    this._syncLabel()
  }

  _buildOptions() {
    this._items = Array.from(this.select.options, (opt) => {
      const li = document.createElement('li')
      li.className = 'custom-select-option'
      li.setAttribute('role', 'option')
      li.dataset.value = opt.value
      li.textContent = opt.text
      li.classList.toggle('is-disabled', opt.disabled)
      li.classList.toggle('is-selected', opt.selected)
      return li
    })
    this.list.replaceChildren(...this._items)
  }

  _syncLabel() {
    const opt = this.select.options[this.select.selectedIndex]
    this._label.textContent = opt ? opt.text : ''
  }

  // ── Events ────────────────────────────────────────────────────

  _bindEvents() {
    this.listen(this.trigger, 'click', (e) => {
      e.stopPropagation()
      this._isOpen ? this.close() : this.open()
    })

    this.listen(this.list, 'click', (e) => {
      const opt = e.target.closest('.custom-select-option')
      if (!opt || opt.classList.contains('is-disabled')) return
      this._pick(opt)
      this.close()
    })

    // The list never takes focus; the trigger handles all keys
    this.listen(this.trigger, 'keydown', (e) => this._onKey(e))
  }

  _onKey(e) {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (!this._isOpen) { this.open(); return }
        if (this._focusedIndex >= 0) {
          this._pick(this._items[this._focusedIndex])
          this.close()
        }
        break
      case 'Escape':
        e.preventDefault()
        this.close()
        break
      case 'Tab':
        this.close()
        break
      case 'ArrowDown':
        e.preventDefault()
        this._isOpen ? this._moveFocus(1) : this.open()
        break
      case 'ArrowUp':
        e.preventDefault()
        this._isOpen ? this._moveFocus(-1) : this.open()
        break
      case 'Home':
        e.preventDefault()
        this._moveFocus(1, -1)
        break
      case 'End':
        e.preventDefault()
        this._moveFocus(-1, this._items.length)
        break
      default:
        // Type-ahead: next enabled option starting with the key, wrapping around
        if (e.key.length === 1) {
          const ch = e.key.toLowerCase()
          const matches = (li) => !li.classList.contains('is-disabled') &&
            li.textContent.trim().toLowerCase().startsWith(ch)
          let match = this._items.findIndex((li, i) => i > this._focusedIndex && matches(li))
          if (match < 0) match = this._items.findIndex(matches)
          if (match >= 0) this._setFocus(match)
        }
    }
  }

  // Step from `from` in direction `dir`, skipping disabled options
  _moveFocus(dir, from = this._focusedIndex) {
    let i = from + dir
    while (this._items[i]?.classList.contains('is-disabled')) i += dir
    if (this._items[i]) this._setFocus(i)
  }

  _setFocus(index) {
    this._items.forEach(li => li.classList.remove('is-focused'))
    const li = this._items[index]
    if (!li) return
    this._focusedIndex = index
    li.classList.add('is-focused')
    li.scrollIntoView({ block: 'nearest' })
  }

  _pick(optionEl) {
    this.select.value = optionEl.dataset.value
    this._items.forEach(li => li.classList.toggle('is-selected', li === optionEl))
    this._syncLabel()
    this.select.dispatchEvent(new Event('change', { bubbles: true }))
    this.emit('select:change', {
      value: optionEl.dataset.value,
      text: optionEl.textContent.trim(),
    }, this.wrapper)
  }

  // ── Public API ────────────────────────────────────────────────

  open() {
    if (this._isOpen || this.trigger.disabled) return
    this._isOpen = true
    this.wrapper.classList.add('open')
    this.trigger.setAttribute('aria-expanded', 'true')
    // Focus the selected option, or the first
    const sel = this._items.findIndex(li => li.classList.contains('is-selected'))
    this._setFocus(sel >= 0 ? sel : 0)

    this._openAc = new AbortController()
    document.addEventListener('click', (e) => {
      if (!this.wrapper.contains(e.target)) this.close()
    }, { signal: this._openAc.signal })

    this.emit('select:open', undefined, this.wrapper)
  }

  close() {
    if (!this._isOpen) return
    this._isOpen = false
    this.wrapper.classList.remove('open')
    this.trigger.setAttribute('aria-expanded', 'false')
    this._items.forEach(li => li.classList.remove('is-focused'))
    this._focusedIndex = -1
    this._openAc.abort()
    this.emit('select:close', undefined, this.wrapper)
  }

  getValue() { return this.select.value }

  setValue(value) {
    const opt = this._items.find(li => li.dataset.value === String(value))
    if (opt && !opt.classList.contains('is-disabled')) this._pick(opt)
  }

  destroy() {
    this.close()
    this.wrapper.remove()
    this.select.hidden = false
    super.destroy()
  }
}
