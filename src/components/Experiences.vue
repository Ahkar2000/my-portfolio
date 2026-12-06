<script setup>
import { ref } from 'vue'
import { experiences } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
const expanded = ref([0])
function toggle(index) { expanded.value = expanded.value.includes(index) ? expanded.value.filter(i => i !== index) : [...expanded.value, index] }
</script>
<template>
  <section id="experiences" class="section experience-section">
    <div class="container experience-layout">
      <div class="experience-intro" data-reveal><p class="eyebrow"><span class="label-line"></span> THE JOURNEY</p><h2>Experience,<br/><span>in production.</span></h2><p>Across logistics, telecommunications, and insurance, I’ve grown from building services to leading teams and solving production challenges.</p><a class="text-button" href="/ahkar-min-htut-cv.pdf" download="Ahkar-Min-Htut-CV.pdf">The full story, in my CV <AppIcon name="download" :size="17"/></a><div class="experience-aside"><AppIcon name="code" :size="32"/><span>Hands-on engineering.<br/>End-to-end ownership.</span></div></div>
      <div class="timeline">
        <article v-for="(experience, index) in experiences" :key="experience.company" class="experience-item" :class="{ 'is-expanded': expanded.includes(index), 'is-current': experience.current }" data-reveal>
          <button class="experience-toggle" :aria-expanded="expanded.includes(index)" :aria-controls="'experience-' + index" @click="toggle(index)"><span class="timeline-point"></span><span class="experience-title"><span class="experience-date">{{ experience.date }} <span v-if="experience.current" class="current-badge">CURRENT</span></span><strong>{{ experience.role }}</strong><span class="experience-company">{{ experience.company }}</span></span><span class="experience-expand"><AppIcon name="plus" :size="20"/></span></button>
          <div :id="'experience-' + index" class="experience-details" :inert="!expanded.includes(index)"><div><p>{{ experience.description }}</p><ul><li v-for="point in experience.points" :key="point">{{ point }}</li></ul><div class="tag-list"><span v-for="tag in experience.tags" :key="tag">{{ tag }}</span></div></div></div>
        </article>
      </div>
    </div>
  </section>
</template>
