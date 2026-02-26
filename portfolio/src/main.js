import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import router from './router'
import './styles/main.scss'

const app = createApp(App)
app.use(router)
app.mount('#app')
