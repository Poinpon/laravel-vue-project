import { createApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import MainLayout from './Layouts/MainLayout.vue'
import { ZiggyVue } from 'ziggy-js'
import { Ziggy } from './ziggy'
import '../css/app.css'

// Glob all pages
const pages = import.meta.glob('./Pages/**/*.vue')

createInertiaApp({
  resolve: async name => {
    const importPage = pages[`./Pages/${name}.vue`]
    if (!importPage) throw new Error(`Page not found: ${name}`)

    const module = await importPage()
    const page = module.default
    page.layout = page.layout || MainLayout
    return page
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .use(ZiggyVue, Ziggy)
      .mount(el)
  },
})
