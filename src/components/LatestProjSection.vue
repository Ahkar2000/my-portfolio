<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { projects } from '../data/portfolio'
import AppIcon from './AppIcon.vue'
import ProjectVisual from './ProjectVisual.vue'
const filter = ref('All work'), selected = ref(null), dialog = ref(null)
const filteredProjects = computed(() => filter.value === 'All work' ? projects : projects.filter(project => project.category === filter.value))
let previousOverflow = ''
async function openProject(project) {
  selected.value = project
  await nextTick()
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  dialog.value.showModal()
}
function closeProject() { dialog.value?.close() }
function onClose() { selected.value = null; document.body.style.overflow = previousOverflow }
onBeforeUnmount(() => { if (selected.value) document.body.style.overflow = previousOverflow })
</script>
<template>
  <section id="projects" class="section container work-section">
    <div class="section-heading" data-reveal><div><p class="eyebrow"><span class="label-line"></span> SELECTED WORK</p><h2>Complex challenges.<br/><span>Considered solutions.</span></h2></div><p class="section-description">A selection of the systems I’ve helped build, optimize, and bring to production.</p></div>
    <div class="project-toolbar" data-reveal><div class="project-filters" role="group" aria-label="Filter projects"><button v-for="category in ['All work', 'Enterprise', 'Freelance']" :key="category" :class="{ selected: filter === category }" :aria-pressed="filter === category" @click="filter = category">{{ category }}<span>{{ category === 'All work' ? projects.length : projects.filter(p => p.category === category).length }}</span></button></div><span class="mono project-note">IDEAS INTO SYSTEMS.</span></div>
    <p class="sr-only" role="status">{{ filteredProjects.length }} projects shown</p>
    <TransitionGroup name="project-list" tag="div" class="project-grid">
      <article v-for="project in filteredProjects" :key="project.id" class="project-card">
        <button class="project-image-button" :aria-label="'Explore ' + project.title" @click="openProject(project)"><ProjectVisual :type="project.visual"/><span class="visual-open"><AppIcon name="plus" :size="20"/></span></button>
        <div class="project-content"><div class="project-meta"><span>{{ project.type }}</span><span>{{ project.category }}</span></div><h3><button @click="openProject(project)">{{ project.title }}</button></h3><p>{{ project.description }}</p><div class="tag-list"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div><div class="project-bottom"><span>{{ project.company }}</span><button class="text-button" @click="openProject(project)">View project <AppIcon name="plus" :size="16"/></button></div></div>
      </article>
    </TransitionGroup>
    <dialog ref="dialog" class="project-dialog" aria-labelledby="project-dialog-title" @close="onClose" @click="event => { if (event.target === dialog) closeProject() }">
      <div v-if="selected" class="dialog-inner"><button class="dialog-close icon-button" aria-label="Close project details" autofocus @click="closeProject"><AppIcon name="close"/></button><p class="eyebrow">{{ selected.company }} · {{ selected.type }}</p><h2 id="project-dialog-title">{{ selected.title }}</h2><p class="dialog-summary">{{ selected.summary }}</p><div class="dialog-metric"><strong>{{ selected.metric }}</strong><span>{{ selected.metricLabel }}</span></div><h3>My contribution</h3><ul class="contribution-list"><li v-for="point in selected.contributions" :key="point">{{ point }}</li></ul><h3>Technology stack</h3><div class="tag-list"><span v-for="tag in selected.stack" :key="tag">{{ tag }}</span></div><p class="dialog-footnote">Professional project overview based on my CV.</p></div>
    </dialog>
  </section>
</template>
