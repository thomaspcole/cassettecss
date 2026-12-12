import { $$, Component } from '../util.js'

export class Tabs extends Component {
  static key = '_fwTabs'
  static selector = '[data-fw-component="tabs"]'

  constructor(el) {
    super(el)
    this.listen(el, 'click', (e) => {
      const link = e.target.closest('.tab-link')
      if (!link) return
      e.preventDefault()
      if (link.dataset.fwTarget) this.show(link.dataset.fwTarget)
    })
  }

  show(targetId) {
    const contentId = this.el.dataset.fwContent
    const contentEl = contentId
      ? document.querySelector(contentId)
      : this.el.nextElementSibling
    if (!contentEl) return

    $$('.tab-item', this.el).forEach(item => item.classList.remove('is-active'))
    this.el.querySelector(`[data-fw-target="${targetId}"]`)
      ?.closest('.tab-item')?.classList.add('is-active')

    $$('.tab-panel', contentEl).forEach(panel => panel.classList.remove('is-active'))
    contentEl.querySelector(targetId)?.classList.add('is-active')

    this.emit('tabs:show', { targetId })
  }
}
