<script setup>
import AppIcon from './AppIcon.vue'
</script>
<template>
  <section id="about" class="section about-section">
    <div class="container about-layout">
      <div class="about-title" data-reveal><p class="eyebrow"><span class="label-line"></span> A LITTLE ABOUT ME</p><h2>Curious by nature.<br/><span>Engineer by practice.</span></h2><div class="about-monogram" aria-hidden="true"><span>am<span class="accent">.</span></span><div class="monogram-orbit"></div><span class="monogram-caption">ALWAYS BUILDING. ALWAYS LEARNING.</span></div></div>
      <div class="about-copy" data-reveal><p class="about-lead">I enjoy the work behind the scenes—the systems, decisions, and small improvements that make everything else possible.</p><p>I’m a backend software engineer based in Bangkok, with approximately four years of experience building enterprise Java applications. My work spans high-volume telecom gateways, insurance workflows, logistics platforms, and AI-enabled services.</p><p>I care about understanding how a system behaves in the real world: under load, across teams, and long after deployment. That means thinking about database performance, concurrency, observability, and the people maintaining the code.</p><div class="about-facts"><div><AppIcon name="code"/><span><small>EDUCATION</small><strong>BSc (Hons) Computing</strong><span>University of Greenwich · June 2026</span></span></div><div><AppIcon name="globe"/><span><small>LANGUAGES</small><strong>English & Burmese</strong><span>Professional working proficiency · Native</span></span></div><div><AppIcon name="pin"/><span><small>BASED IN</small><strong>Bangkok, Thailand</strong><span>Phrakanong</span></span></div></div></div>
    </div>
  </section>
</template>
