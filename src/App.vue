<script setup lang="ts">
import Navbar from './components/layout/Navbar.vue';
import Footer from './components/layout/Footer.vue';
import Hero from './components/sections/Hero.vue';
import About from './components/sections/About.vue';
import Experience from './components/sections/Experience.vue';
import Projects from './components/sections/Projects.vue';
import Skills from './components/sections/Skills.vue';
import Certificates from './components/sections/Certificates.vue';
import Contact from './components/sections/Contact.vue';
import { Toaster } from 'vue-sonner';
</script>

<template>
  <div class="min-h-screen bg-zinc-950">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certificates />
      <Contact />
    </main>
    <Footer />
  </div>
  <Teleport to="body">
    <Toaster :rich-colors="true" position="top-right" />
  </Teleport>
</template>
