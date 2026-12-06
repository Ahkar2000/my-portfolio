<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import AppIcon from './AppIcon.vue'
const open = ref(false), active = ref(''), toggle = ref(null)
const links = [{ name: 'Work', id: 'projects' }, { name: 'Experience', id: 'experiences' }, { name: 'Expertise', id: 'skills' }, { name: 'About', id: 'about' }]
let observer
const closeOnEscape = event => { if (event.key === 'Escape' && open.value) { open.value = false; toggle.value?.focus() } }
onMounted(() => {
  observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) active.value = entry.target.id }) }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 })
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section))
  window.addEventListener('keydown', closeOnEscape)
})
onBeforeUnmount(() => { observer?.disconnect(); window.removeEventListener('keydown', closeOnEscape) })
</script>
<template>
  <header class="site-header"><div class="container nav-inner">
    <a class="wordmark" href="#home" aria-label="Ahkar Min Htut home" @click="open = false">ahkar<span class="wordmark-dot">.</span></a>
    <nav id="main-navigation" :class="{ 'is-open': open }" aria-label="Main navigation">
      <a v-for="link in links" :key="link.id" :href="'#' + link.id" :class="{ active: active === link.id }" :aria-current="active === link.id ? 'location' : undefined" @click="open = false">{{ link.name }}</a>
      <a href="#contact" class="nav-contact" @click="open = false">Let’s talk <AppIcon name="mail" :size="16" /></a>
    </nav>
    <button ref="toggle" class="menu-toggle icon-button" :aria-expanded="open" aria-controls="main-navigation" :aria-label="open ? 'Close navigation' : 'Open navigation'" @click="open = !open"><AppIcon v-if="open" name="close" /><span v-else class="menu-lines"><i></i><i></i></span></button>
  </div></header>
</template>
