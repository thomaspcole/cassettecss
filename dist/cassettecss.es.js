// src/js/util.js
function e(e, t = document) {
	return Array.from(t.querySelectorAll(e));
}
var t = class {
	constructor(e) {
		this.el = e, this._ac = new AbortController(), e[this.constructor.key] = this;
	}
	listen(e, t, n, r) {
		e.addEventListener(t, n, {
			...r,
			signal: this._ac.signal
		});
	}
	bindTriggers(t, n) {
		this.el.id && e(`[data-fw-toggle="${t}"][data-fw-target="#${CSS.escape(this.el.id)}"]`).forEach((e) => this.listen(e, "click", n));
	}
	emit(e, t, n = this.el) {
		n.dispatchEvent(new CustomEvent(`fw:${e}`, {
			bubbles: !0,
			detail: t
		}));
	}
	destroy() {
		this._ac.abort(), delete this.el[this.constructor.key];
	}
	static init(t = this.selector) {
		return e(t).map((e) => this.getInstance(e) ?? new this(e));
	}
	static getInstance(e) {
		return e[this.key] ?? null;
	}
}, n = class n extends t {
	static key = "_fwModal";
	static selector = "[data-fw-component=\"modal\"]";
	static defaults = { keyboard: !0 };
	constructor(t, r = {}) {
		super(t), this.options = {
			...n.defaults,
			...r
		}, this._isOpen = !1, this.bindTriggers("modal", () => this.show()), e("[data-fw-dismiss=\"modal\"]", t).forEach((e) => {
			this.listen(e, "click", () => this.hide());
		}), this.listen(t, "click", (e) => {
			e.target === t && this.hide();
		});
	}
	show() {
		this._isOpen || (this._isOpen = !0, this.el.style.display = "flex", document.body.style.overflow = "hidden", this.options.keyboard && (this._openAc = new AbortController(), document.addEventListener("keydown", (e) => {
			e.key === "Escape" && this.hide();
		}, { signal: this._openAc.signal })), this.emit("modal:show"));
	}
	hide() {
		this._isOpen && (this._isOpen = !1, this.el.style.display = "none", document.body.style.overflow = "", this._openAc?.abort(), this.emit("modal:hide"));
	}
	destroy() {
		this.hide(), super.destroy();
	}
}, r = class extends t {
	static key = "_fwDropdown";
	static selector = "[data-fw-component=\"dropdown\"]";
	constructor(e) {
		super(e), this.toggle = e.querySelector(".dropdown-toggle"), this.menu = e.querySelector(".dropdown-menu"), this.chevron = e.querySelector(".dropdown-chevron"), this._isOpen = !1, this.toggle && this.menu && (this.toggle.setAttribute("aria-expanded", "false"), this.listen(this.toggle, "click", () => {
			this._isOpen ? this.hide() : this.show();
		}), this.listen(this.menu, "click", (e) => {
			let t = e.target.closest(".dropdown-item");
			t && !t.classList.contains("is-disabled") && this.hide();
		}));
	}
	show() {
		if (this._isOpen) return;
		this._isOpen = !0, this.menu.style.display = "block", this.chevron?.classList.add("is-open"), this.toggle.setAttribute("aria-expanded", "true"), this._openAc = new AbortController();
		let { signal: e } = this._openAc;
		document.addEventListener("click", (e) => {
			this.el.contains(e.target) || this.hide();
		}, {
			capture: !0,
			signal: e
		}), document.addEventListener("keydown", (e) => {
			e.key === "Escape" && (this.hide(), this.toggle.focus());
		}, { signal: e }), this.emit("dropdown:show");
	}
	hide() {
		this._isOpen && (this._isOpen = !1, this.menu.style.display = "none", this.chevron?.classList.remove("is-open"), this.toggle.setAttribute("aria-expanded", "false"), this._openAc.abort(), this.emit("dropdown:hide"));
	}
	destroy() {
		this.hide(), super.destroy();
	}
}, i = class n extends t {
	static key = "_fwAccordion";
	static selector = "[data-fw-component=\"accordion\"]";
	constructor(e) {
		super(e), this.btn = e.querySelector(".accordion-btn"), this.body = e.querySelector(".accordion-body"), this.chevron = e.querySelector(".accordion-chevron"), this._isOpen = !1, this.btn && this.body && (this._set(e.dataset.fwOpen === "true"), this.listen(this.btn, "click", () => this.toggle()));
	}
	_set(e) {
		this._isOpen = e;
		for (let t of [
			this.el,
			this.btn,
			this.chevron
		]) t?.classList.toggle("is-open", e);
		this.btn.setAttribute("aria-expanded", String(e));
	}
	toggle() {
		this._isOpen ? this.close() : this.open();
	}
	open() {
		if (this._isOpen) return;
		this._set(!0);
		let t = this.el.closest("[data-fw-accordion]");
		t && e(n.selector, t).forEach((e) => {
			e !== this.el && n.getInstance(e)?.close();
		}), this.emit("accordion:open");
	}
	close() {
		this._isOpen && (this._set(!1), this.emit("accordion:close"));
	}
}, a = class extends t {
	static key = "_fwCustomSelect";
	static selector = "select[data-fw-component=\"custom-select\"]";
	constructor(e) {
		super(e), this.select = e, this._isOpen = !1, this._focusedIndex = -1, this._items = [], this._build(), this._bindEvents();
	}
	_build() {
		let e = this.select;
		this.wrapper = document.createElement("div"), this.wrapper.className = "custom-select", this.trigger = document.createElement("button"), this.trigger.type = "button", this.trigger.className = "custom-select-trigger", this.trigger.setAttribute("aria-haspopup", "listbox"), this.trigger.setAttribute("aria-expanded", "false"), e.disabled && (this.trigger.disabled = !0, this.wrapper.classList.add("is-disabled")), this._label = document.createElement("span"), this.arrow = document.createElement("span"), this.arrow.className = "custom-select-arrow", this.trigger.append(this._label, this.arrow), this.list = document.createElement("ul"), this.list.className = "custom-select-list", this.list.setAttribute("role", "listbox"), this._buildOptions(), this.wrapper.append(this.trigger, this.list), e.after(this.wrapper), e.hidden = !0, this._syncLabel();
	}
	_buildOptions() {
		this._items = Array.from(this.select.options, (e) => {
			let t = document.createElement("li");
			return t.className = "custom-select-option", t.setAttribute("role", "option"), t.dataset.value = e.value, t.textContent = e.text, t.classList.toggle("is-disabled", e.disabled), t.classList.toggle("is-selected", e.selected), t;
		}), this.list.replaceChildren(...this._items);
	}
	_syncLabel() {
		let e = this.select.options[this.select.selectedIndex];
		this._label.textContent = e ? e.text : "";
	}
	_bindEvents() {
		this.listen(this.trigger, "click", (e) => {
			e.stopPropagation(), this._isOpen ? this.close() : this.open();
		}), this.listen(this.list, "click", (e) => {
			let t = e.target.closest(".custom-select-option");
			t && !t.classList.contains("is-disabled") && (this._pick(t), this.close());
		}), this.listen(this.trigger, "keydown", (e) => this._onKey(e));
	}
	_onKey(e) {
		switch (e.key) {
			case "Enter":
			case " ":
				if (e.preventDefault(), !this._isOpen) {
					this.open();
					return;
				}
				this._focusedIndex >= 0 && (this._pick(this._items[this._focusedIndex]), this.close());
				break;
			case "Escape":
				e.preventDefault(), this.close();
				break;
			case "Tab":
				this.close();
				break;
			case "ArrowDown":
				e.preventDefault(), this._isOpen ? this._moveFocus(1) : this.open();
				break;
			case "ArrowUp":
				e.preventDefault(), this._isOpen ? this._moveFocus(-1) : this.open();
				break;
			case "Home":
				e.preventDefault(), this._moveFocus(1, -1);
				break;
			case "End":
				e.preventDefault(), this._moveFocus(-1, this._items.length);
				break;
			default: if (e.key.length === 1) {
				let t = e.key.toLowerCase(), n = (e) => !e.classList.contains("is-disabled") && e.textContent.trim().toLowerCase().startsWith(t), r = this._items.findIndex((e, t) => t > this._focusedIndex && n(e));
				r < 0 && (r = this._items.findIndex(n)), r >= 0 && this._setFocus(r);
			}
		}
	}
	_moveFocus(e, t = this._focusedIndex) {
		let n = t + e;
		for (; this._items[n]?.classList.contains("is-disabled");) n += e;
		this._items[n] && this._setFocus(n);
	}
	_setFocus(e) {
		this._items.forEach((e) => e.classList.remove("is-focused"));
		let t = this._items[e];
		t && (this._focusedIndex = e, t.classList.add("is-focused"), t.scrollIntoView({ block: "nearest" }));
	}
	_pick(e) {
		this.select.value = e.dataset.value, this._items.forEach((t) => t.classList.toggle("is-selected", t === e)), this._syncLabel(), this.select.dispatchEvent(new Event("change", { bubbles: !0 })), this.emit("select:change", {
			value: e.dataset.value,
			text: e.textContent.trim()
		}, this.wrapper);
	}
	open() {
		if (this._isOpen || this.trigger.disabled) return;
		this._isOpen = !0, this.wrapper.classList.add("open"), this.trigger.setAttribute("aria-expanded", "true");
		let e = this._items.findIndex((e) => e.classList.contains("is-selected"));
		this._setFocus(e >= 0 ? e : 0), this._openAc = new AbortController(), document.addEventListener("click", (e) => {
			this.wrapper.contains(e.target) || this.close();
		}, { signal: this._openAc.signal }), this.emit("select:open", void 0, this.wrapper);
	}
	close() {
		this._isOpen && (this._isOpen = !1, this.wrapper.classList.remove("open"), this.trigger.setAttribute("aria-expanded", "false"), this._items.forEach((e) => e.classList.remove("is-focused")), this._focusedIndex = -1, this._openAc.abort(), this.emit("select:close", void 0, this.wrapper));
	}
	getValue() {
		return this.select.value;
	}
	setValue(e) {
		let t = this._items.find((t) => t.dataset.value === String(e));
		t && !t.classList.contains("is-disabled") && this._pick(t);
	}
	destroy() {
		this.close(), this.wrapper.remove(), this.select.hidden = !1, super.destroy();
	}
}, o = class extends t {
	static key = "_fwTabs";
	static selector = "[data-fw-component=\"tabs\"]";
	constructor(e) {
		super(e), this.listen(e, "click", (e) => {
			let t = e.target.closest(".tab-link");
			t && (e.preventDefault(), t.dataset.fwTarget && this.show(t.dataset.fwTarget));
		});
	}
	show(t) {
		let n = this.el.dataset.fwContent, r = n ? document.querySelector(n) : this.el.nextElementSibling;
		r && (e(".tab-item", this.el).forEach((e) => e.classList.remove("is-active")), this.el.querySelector(`[data-fw-target="${t}"]`)?.closest(".tab-item")?.classList.add("is-active"), e(".tab-panel", r).forEach((e) => e.classList.remove("is-active")), r.querySelector(t)?.classList.add("is-active"), this.emit("tabs:show", { targetId: t }));
	}
}, s = class e extends t {
	static key = "_fwToast";
	static selector = "[data-fw-component=\"toast\"]";
	static defaults = { duration: 4e3 };
	constructor(t, n = {}) {
		super(t);
		let { fwDuration: r } = t.dataset;
		this.options = {
			...e.defaults,
			...r !== void 0 && { duration: Number(r) },
			...n
		}, this._timer = null, this.bindTriggers("toast", () => this.show());
		let i = t.querySelector("[data-fw-dismiss=\"toast\"]");
		i && this.listen(i, "click", () => this.hide());
	}
	show() {
		clearTimeout(this._timer), this.el.style.display = "flex", this.options.duration > 0 && (this._timer = setTimeout(() => this.hide(), this.options.duration)), this.emit("toast:show");
	}
	hide() {
		clearTimeout(this._timer), this._timer = null, this.el.style.display = "none", this.emit("toast:hide");
	}
	destroy() {
		clearTimeout(this._timer), super.destroy();
	}
}, c = {
	Modal: n,
	Dropdown: r,
	Accordion: i,
	CustomSelect: a,
	Tabs: o,
	Toast: s
};
if (typeof document < "u") {
	let e = () => Object.values(c).forEach((e) => e.init());
	document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e(), window.CassetteCSS = c;
}
export { i as Accordion, a as CustomSelect, r as Dropdown, n as Modal, o as Tabs, s as Toast, c as default };
