<script setup lang="ts">
import Navbar from './components/layout/Navbar.vue';
import Footer from './components/layout/Footer.vue';
import Hero from './components/sections/Hero.vue';
import About from './components/sections/About.vue';
</script>

<template>
  <div class="min-h-screen bg-zinc-950">
    <Navbar />
    <main>
      <Hero />
      <About />
    </main>
    <Footer />
  </div>
</template>
