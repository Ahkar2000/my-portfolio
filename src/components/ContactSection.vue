<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { profile } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
const copyStatus = ref(''), emailText = ref(null)
let timeout
async function copyEmail() {
  clearTimeout(timeout)
  try {
    await navigator.clipboard.writeText(profile.email)
    copyStatus.value = 'Email copied'
  } catch {
    const selection = window.getSelection()
    const range = document.createRange()
    range.selectNodeContents(emailText.value)
    selection.removeAllRanges()
    selection.addRange(range)
    copyStatus.value = 'Email selected—copy with your keyboard'
  }
  timeout = setTimeout(() => { copyStatus.value = '' }, 4500)
}
onBeforeUnmount(() => clearTimeout(timeout))
</script>
<template>
  <section id="contact" class="contact-section container" data-reveal>
    <div class="contact-top"><p class="eyebrow">HAVE SOMETHING IN MIND?</p><AppIcon name="spark" :size="36"/></div>
    <h2>Let’s build<br/>something <span>that matters.</span></h2>
    <div class="contact-bottom"><div><p>Have a backend challenge, a project idea, or a role in mind?<br class="desktop-break"/> I’d love to hear about it.</p><div class="email-row"><a ref="emailText" :href="'mailto:' + profile.email">{{ profile.email }}</a><button class="icon-button copy-email" aria-label="Copy email address" @click="copyEmail"><AppIcon :name="copyStatus === 'Email copied' ? 'check' : 'copy'" :size="18"/></button></div><span class="copy-status" role="status">{{ copyStatus }}</span></div><a class="button button-dark" :href="'mailto:' + profile.email">Start a conversation <AppIcon name="mail" :size="18"/></a></div>
    <div class="contact-links"><a :href="profile.github" target="_blank" rel="noopener noreferrer"><AppIcon name="github" :size="17"/>GitHub</a><a :href="'tel:' + profile.phoneLink"><AppIcon name="phone" :size="17"/>{{ profile.phone }}</a><a :href="profile.resume" download="Ahkar-Min-Htut-CV.pdf"><AppIcon name="download" :size="17"/>Download CV</a></div>
  </section>
</template>
