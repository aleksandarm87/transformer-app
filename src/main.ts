import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { vClickOutside } from './directives/clickOutside'

import App from './App.vue'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.directive('click-outside', vClickOutside)
app.mount('#app')
