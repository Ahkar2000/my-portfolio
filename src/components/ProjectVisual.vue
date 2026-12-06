<script setup>
import AppIcon from './AppIcon.vue'
defineProps({ type: String })
const captions = {
  logistics: 'TRACKING / BILLING / OPERATIONS',
  ai: 'RETRIEVE / AUGMENT / RESPOND',
  telecom: 'HIGH VOLUME. EVERY DAY.',
  insurance: 'CONSISTENCY AT EVERY TRANSACTION',
  workforce: 'PEOPLE / PROCESSES / IN SYNC',
  cloud: 'DISTRIBUTED / OBSERVABLE / RESILIENT',
}
</script>
<template>
  <div class="project-visual" :class="'visual-' + type" aria-hidden="true">
    <div class="visual-scene">
    <template v-if="type === 'logistics'">
      <svg class="route-map" viewBox="0 0 560 240" fill="none">
        <path class="map-street" d="M-10 70H570M-10 170H570M90-10V250M270-10V250M450-10V250M-20 230 180 30h240l160 160M-20 10l230 230"/>
        <path class="delivery-route" d="M90 170V70h180v100h180V70"/>
        <circle class="route-point" cx="90" cy="170" r="7"/><circle class="route-point" cx="270" cy="70" r="7"/><circle class="route-point" cx="450" cy="70" r="7"/>
        <circle class="delivery-packet" r="5"/>
      </svg>
      <div class="visual-float route-label"><AppIcon name="pin" :size="16"/>Tracking every step</div>
      <div class="route-parcel"><AppIcon name="layers" :size="30"/></div>
    </template>
    <template v-else-if="type === 'ai'">
      <div class="ai-docs"><div v-for="i in 3" :key="i" :style="{ '--i': i }"><i></i><i></i><i></i></div></div>
      <div class="ai-path"><i></i><i></i><i></i></div><div class="ai-core"><AppIcon name="spark" :size="38"/><span>Gemini</span></div>
      <div class="visual-float ai-label"><AppIcon name="database" :size="15"/> Context meets intelligence</div>
    </template>
    <template v-else-if="type === 'telecom'">
      <div class="telecom-orbit orbit-one"></div><div class="telecom-orbit orbit-two"></div><div class="telecom-orbit orbit-three"></div>
      <div class="telecom-center"><AppIcon name="server" :size="28"/></div>
      <div class="waveform"><i v-for="i in 30" :key="i" :style="{ '--i': i, '--height': ((i * 17) % 43 + 12) + 'px' }"></i></div>
      <div class="visual-float telecom-label">USSD <span>/</span> SMS <span>/</span> PUSH</div>
    </template>
    <template v-else-if="type === 'insurance'">
      <div class="insurance-sheets"><div class="sheet-back"></div><div class="insurance-sheet"><div class="sheet-top"><AppIcon name="shield" :size="28"/><span>Policy lifecycle</span></div><div v-for="label in ['Policy & premium', 'Claims & accounting', 'Payment processing']" :key="label" class="sheet-row"><span>{{ label }}</span><AppIcon name="check" :size="16"/></div></div></div>
    </template>
    <template v-else-if="type === 'workforce'">
      <div class="workflow"><div v-for="(label, i) in ['Onboarding', 'Assignments', 'Attendance']" :key="label" :style="{ '--i': i }"><span class="workflow-avatar">{{ ['ON', 'AS', 'AT'][i] }}</span><span>{{ label }}<small>{{ ['Secure access', 'Connected teams', 'Real-time updates'][i] }}</small></span><AppIcon name="check" :size="18"/></div></div>
    </template>
    <template v-else>
      <div class="cloud-diagram"><div class="load-balancer"><AppIcon name="cloud" :size="23"/><span>Load balancer</span></div><div class="cloud-branch"></div><div class="cloud-instances"><div v-for="i in 5" :key="i" :style="{ '--i': i }"><AppIcon name="server" :size="19"/><span>EC2</span></div></div><div class="cloud-database"><AppIcon name="database" :size="16"/>PgBouncer + PostgreSQL</div></div>
    </template>
    </div>
    <span class="visual-caption">{{ captions[type] || captions.cloud }}</span>
  </div>
</template>
