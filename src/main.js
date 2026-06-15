import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './routes'
import './index.css'
import { createUnhead } from '@unhead/vue'

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app, router, routes, isClient }) => {
    const head = createUnhead()
    app.use(head)
  }
)
