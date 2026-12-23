import { createApp } from 'vue'
import App from './App.vue'
import './base.css'
import { restoreLang } from './lib/i18n.ts'

restoreLang()
createApp(App).mount('#app')
