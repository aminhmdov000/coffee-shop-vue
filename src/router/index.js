import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Menu from '../pages/Menu.vue'
import Contact from '../pages/Contactus.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/menu', component: Menu },
    { path: '/contact', component: Contact },
  ],

  scrollBehavior(to,from,savedPosition){
    return{
      top:0,
      behavior: 'smooth'
    }
  }
})

export default router
