import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/Editor.vue') },
  { path: '/preview', component: () => import('../views/Preview.vue') }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
