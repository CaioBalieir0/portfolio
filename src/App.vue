<script setup lang="ts">
import Navbar from './components/layout/Navbar.vue';
import Footer from './components/layout/Footer.vue';
import Hero from './components/sections/Hero.vue';
import About from './components/sections/About.vue';
import Experience from './components/sections/Experience.vue';
import Projects from './components/sections/Projects.vue';
</script>

<template>
  <div class="min-h-screen bg-zinc-950">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
    </main>
    <Footer />
  </div>
</template>
