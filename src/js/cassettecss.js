import '../scss/cassettecss.scss'
import { Modal } from './plugins/modal.js'
import { Dropdown } from './plugins/dropdown.js'
import { Accordion } from './plugins/accordion.js'
import { CustomSelect } from './plugins/custom-select.js'
import { Tabs } from './plugins/tabs.js'
import { Toast } from './plugins/toast.js'

const CassetteCSS = { Modal, Dropdown, Accordion, CustomSelect, Tabs, Toast }

// Guarded so the module can be imported during SSR / in Node without a DOM
if (typeof document !== 'undefined') {
  const initAll = () => Object.values(CassetteCSS).forEach(Plugin => Plugin.init())
  // A late-loaded script would miss DOMContentLoaded, so init right away then
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll)
  } else {
    initAll()
  }
  window.CassetteCSS = CassetteCSS
}

export default CassetteCSS
export { Modal, Dropdown, Accordion, CustomSelect, Tabs, Toast }
