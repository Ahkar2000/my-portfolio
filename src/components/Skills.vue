<script setup>
import { skillGroups } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
</script>
<template>
  <section id="skills" class="section container">
    <div class="section-heading" data-reveal><div><p class="eyebrow"><span class="label-line"></span> MY TOOLKIT</p><h2>The right tools.<br/><span>A deeper understanding.</span></h2></div><p class="section-description">Technology is the means. Reliable, maintainable systems are the goal.</p></div>
    <div class="skills-grid"><article v-for="(group, index) in skillGroups" :key="group.title" class="skill-card" :style="{ '--delay': (index % 3) * 75 + 'ms' }" data-reveal><div class="skill-icon"><AppIcon :name="group.icon" :size="25"/></div><h3>{{ group.title }}</h3><p>{{ group.description }}</p><div class="tag-list"><span v-for="skill in group.skills" :key="skill">{{ skill }}</span></div></article></div>
  </section>
</template>
