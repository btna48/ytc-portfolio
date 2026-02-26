import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/works', name: 'works', component: () => import('@/views/WorksView.vue') },
  { path: '/works/:slug', name: 'work-detail', component: () => import('@/views/WorkDetailView.vue') },
  { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
  { path: '/articles', name: 'articles', component: () => import('@/views/ArticlesView.vue') },
  { path: '/contact', name: 'contact', component: () => import('@/views/ContactView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
