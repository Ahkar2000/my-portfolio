<script setup>
import AppIcon from './AppIcon.vue'
defineProps({ motionPaused: Boolean })
defineEmits(['toggle-motion'])
const year = new Date().getFullYear()
</script>
<template>
  <footer class="site-footer container"><a class="wordmark" href="#home">ahkar<span class="wordmark-dot">.</span></a><p>© {{ year }} Ahkar Min Htut</p><button class="motion-toggle" :aria-pressed="motionPaused" @click="$emit('toggle-motion')"><AppIcon :name="motionPaused ? 'play' : 'pause'" :size="14"/>{{ motionPaused ? 'Resume animations' : 'Pause animations' }}</button><span class="footer-note">Built with care. Powered by curiosity.</span></footer>
</template>
