<script setup lang="ts">
import Hero from './components/Hero.vue'
import Footer from './components/Footer.vue'
import MissionAndVision from './components/MissionAndVision.vue'
import Header from './components/Header.vue'
import Initiatives from './components/Initiatives.vue'
import Nuance from './components/Nuance.vue'
import BuildOnChain from './components/BuildOnChain.vue'
import Membership from './components/Membership.vue'
import Contact from './components/Contact.vue'
import Support from './components/Support.vue'
import FAQs from './components/FAQs.vue'
import WhoWeAre from './components/WhoWeAre.vue'
</script>

<template>
  <div class="relative min-h-[100dvh] bg-image bg-[#1b1a1d]">
    <Header class="sticky top-0 z-50" />
    <Hero />
    <MissionAndVision />
    <Initiatives />
    <Membership />
    <BuildOnChain />
    <WhoWeAre />
    <Nuance />
    <Contact />
    <Support />
    <FAQs />
    <Footer />
  </div>
</template>
<style scoped>
.bg-image {
  background-image: url("/background.svg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>