<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import AppIcon from './AppIcon.vue'
const visible = ref(false)
const onScroll = () => { visible.value = window.scrollY > 700 }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
<template><Transition name="back-top"><a v-if="visible" href="#home" class="back-to-top icon-button" aria-label="Back to top"><AppIcon name="up"/></a></Transition></template>
