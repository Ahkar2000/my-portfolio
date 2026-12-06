<script setup>
import AppIcon from './AppIcon.vue'
import { profile } from '../data/portfolio'
const technologies = ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'AWS', 'Kafka', 'Docker']
</script>
<template>
  <section id="home" class="hero container">
    <div class="hero-topline hero-enter"><span class="eyebrow">SOFTWARE ENGINEER · SYSTEMS THINKER</span><span class="location"><AppIcon name="pin" :size="14" /> {{ profile.location }}</span></div>
    <div class="hero-layout">
      <div class="hero-copy">
        <p class="hero-intro hero-enter">Hi, I’m Ahkar Min Htut.</p>
        <h1 class="hero-enter">Reliable systems.<br /><span>Real-world impact.</span></h1>
        <p class="hero-description hero-enter">I build the backend that keeps businesses moving. Java, distributed systems, and thoughtful engineering—from the first API to production at scale.</p>
        <div class="hero-actions hero-enter"><a class="button button-primary" href="#projects">Explore my work <AppIcon name="layers" :size="18" /></a><a class="button button-secondary" :href="profile.resume" download="Ahkar-Min-Htut-CV.pdf">Download CV <AppIcon name="download" :size="18" /></a></div>
        <p class="current-role hero-enter"><span class="role-line"></span> Senior Backend Developer at <strong>Ninja Van</strong></p>
      </div>
      <div class="system-visual hero-enter" role="img" aria-label="Conceptual backend architecture showing requests passing through an API gateway, Spring Boot services, a database, cache, and event stream">
        <div class="system-top"><span class="window-dots"><i></i><i></i><i></i></span><span>behind the interface</span><AppIcon name="code" :size="16" /></div>
        <div class="system-body">
          <div class="system-caption"><span>BUILT TO CONNECT.</span><span class="mono">{ }</span></div>
          <div class="request-stream"><span v-for="i in 9" :key="i" :style="{ '--i': i }"></span></div>
          <div class="gateway-node"><AppIcon name="shield" :size="17" /><span>API Gateway</span><span class="node-label">REST / JWT</span></div>
          <div class="system-connector connector-one"><i></i></div>
          <div class="service-nodes"><div v-for="(node, i) in ['Tracking', 'Billing', 'Support']" :key="node" class="service-node" :style="{ '--i': i }"><AppIcon :name="['pin', 'layers', 'spark'][i]" :size="20" /><span>{{ node }}</span><small>Spring Boot</small></div></div>
          <div class="system-connector connector-two"><i></i></div>
          <div class="data-nodes"><div><AppIcon name="database" :size="17" /><span>PostgreSQL</span></div><div><AppIcon name="layers" :size="17" /><span>Redis</span></div><div><AppIcon name="server" :size="17" /><span>Kafka</span></div></div>
          <div class="system-footer"><span class="signal-bars"><i></i><i></i><i></i><i></i><i></i></span><span>Designed for the real world.</span></div>
        </div>
        <div class="system-note">A conceptual view of how I build.</div>
      </div>
    </div>
    <div class="hero-bottom hero-enter"><span class="mono">BACKEND IS MY ELEMENT.</span><div class="tech-inline"><span v-for="tech in technologies" :key="tech">{{ tech }}</span></div><a class="scroll-cue" href="#projects" aria-label="Scroll to selected work"><span></span></a></div>
    <div class="impact-strip" data-reveal><div><strong>1M<span>+</span></strong><p>Daily users supported<span>Telecom gateway services</span></p></div><div><strong>10k<span>+</span></strong><p>Orders processed daily<span>Logistics platform</span></p></div><div><strong>20–30<span>%</span></strong><p>Lower query latency<span>Ninja Van backend services</span></p></div></div>
  </section>
</template>
