<script setup>
import { RouterLink, RouterView } from 'vue-router'
import{ref, onMounted, onUnmounted} from 'vue'
const isOpen = ref(false)
const navbarRef = ref(null)
const handleClickOutside = (e) => {
  if(!navbarRef.value) return

  if(isOpen.value && !navbarRef.value.contains(e.target)){
    isOpen.value = false
  }
}
const closeMenu = () => {
  isOpen.value = false
}

const isScrolled = ref(false)
const handleScroll = () => {
  isScrolled.value = window.scrollY>80
  if(isOpen.value){
    isOpen.value = false
  }
}
onMounted(() =>{
  window.addEventListener('scroll', handleScroll)
  document.addEventListener('click', handleClickOutside)
})
onUnmounted(() =>{
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('scroll', handleScroll)
})
// let lastScroll = window.scrollY

// const handleScroll = () => {
//   const currentScroll = window.scrollY

//   if (isOpen.value && Math.abs(currentScroll - lastScroll) > 20) {
//     isOpen.value = false
//   }

//   lastScroll = currentScroll
// }

</script>

<template>
  <nav :class="['navbar', {scrolled: isScrolled}]" ref="navbarRef">
    <div class="brand">
      Coffee Shop
    </div>
    <div class="hamburger" :class="{active: isOpen}" @click.stop="isOpen=!isOpen">
      <span></span>
      <span></span>
      <span></span>
    </div>
      <ul class="nav-links" :class="{open:isOpen}">
        <li class="nav-router">
          <RouterLink @click="closeMenu" to="/">Home</RouterLink>
        </li>
        <li class="nav-router">
          <RouterLink @click="closeMenu" to="/menu">Menu</RouterLink>
        </li>
        <li class="nav-router">
          <RouterLink @click="closeMenu" to="/about">About</RouterLink>
        </li>
        <li class="nav-router">
          <RouterLink @click="closeMenu" to="/contact">Contact us</RouterLink>
        </li>
      </ul>
</nav>

  <RouterView/>
</template>


<!-- USING OPEN-CLOSE MENU -->
<!-- import { onMounted, onUnmounted } from 'vue'

export function useClickOutside(elRef, callback) {
  const handler = (e) => {
    if (!elRef.value || elRef.value.contains(e.target)) return
    callback()
  }

  onMounted(() => document.addEventListener('click', handler))
  onUnmounted(() => document.removeEventListener('click', handler))
}
Component-də:
js
Copy code
import { ref } from 'vue'
import { useClickOutside } from '@/composables/useClickOutside'

const navbarRef = ref(null)
const isOpen = ref(false)

useClickOutside(navbarRef, () => {
  isOpen.value = false
}) -->




