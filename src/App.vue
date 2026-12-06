<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import Skills from './components/Skills.vue'
import Experiences from './components/Experiences.vue'
import LatestProjSection from './components/LatestProjSection.vue'
import ContactSection from './components/ContactSection.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'
const motionPaused = ref(false)
let observer, frame
const updateProgress = () => {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const height = document.documentElement.scrollHeight - window.innerHeight
    document.documentElement.style.setProperty('--scroll-progress', height > 0 ? window.scrollY / height : 0)
  })
}
onMounted(() => {
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    })
  }, { threshold: 0.08 })
  document.querySelectorAll('[data-reveal]').forEach(element => { element.classList.add('reveal-ready'); observer.observe(element) })
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress)
  updateProgress()
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>
<template>
  <div class="site-shell" :class="{ 'motion-paused': motionPaused }">
    <a href="#main" class="skip-link">Skip to content</a>
    <div class="reading-progress" aria-hidden="true"></div>
    <NavBar />
    <main id="main">
      <HeroSection /><LatestProjSection /><Experiences /><Skills /><AboutSection /><ContactSection />
    </main>
    <Footer :motion-paused="motionPaused" @toggle-motion="motionPaused = !motionPaused" />
    <BackToTop />
  </div>
</template>
