export function $$(selector, context = document) {
  return Array.from(context.querySelectorAll(selector))
}

// Shared plumbing for every plugin: instance registry, idempotent init,
// listener cleanup on destroy(), and namespaced events.
// Subclasses set `static key` (the element property holding the instance)
// and `static selector` (what init() picks up by default).
export class Component {
  constructor(el) {
    this.el = el
    this._ac = new AbortController()
    el[this.constructor.key] = this
  }

  // addEventListener that destroy() undoes
  listen(target, type, fn, opts) {
    target.addEventListener(type, fn, { ...opts, signal: this._ac.signal })
  }

  // Wire up every [data-fw-toggle="<type>"][data-fw-target="#<id>"] for this element
  bindTriggers(type, fn) {
    if (!this.el.id) return
    const target = `#${CSS.escape(this.el.id)}`
    $$(`[data-fw-toggle="${type}"][data-fw-target="${target}"]`)
      .forEach(trigger => this.listen(trigger, 'click', fn))
  }

  emit(name, detail, target = this.el) {
    target.dispatchEvent(new CustomEvent(`fw:${name}`, { bubbles: true, detail }))
  }

  destroy() {
    this._ac.abort()
    delete this.el[this.constructor.key]
  }

  // Safe to call repeatedly (e.g. after injecting new markup)
  static init(selector = this.selector) {
    return $$(selector).map(el => this.getInstance(el) ?? new this(el))
  }

  static getInstance(el) {
    return el[this.key] ?? null
  }
}
