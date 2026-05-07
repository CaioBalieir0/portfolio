<script setup lang="ts">
import { personal } from '@/data/personal';
import GitHubIcon from '../Icons/GitHubIcon.vue';
import LinkedInIcon from '../Icons/LinkedInIcon.vue';
</script>

<template>
  <footer class="border-t border-zinc-800 py-8">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 sm:flex-row sm:justify-between"
    >
      <p class="text-xs text-zinc-500">
        © {{ new Date().getFullYear() }} Caio Balieiro Mariano
      </p>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-4">
          <a
            :href="personal.github"
            target="_blank"
            rel="noopener noreferrer"
            class="text-zinc-500 transition-colors hover:text-zinc-300"
            aria-label="GitHub"
          >
            <GitHubIcon :size="20" />
          </a>
          <a
            :href="personal.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="text-zinc-500 transition-colors hover:text-zinc-300"
            aria-label="LinkedIn"
          >
            <LinkedInIcon :size="20" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
