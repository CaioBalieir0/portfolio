<script lang="ts" setup>
import { computed } from 'vue';
import { Mail, Download } from 'lucide-vue-next';
import GitHubIcon from '../Icons/GitHubIcon.vue';
import { personal } from '@/data/personal';
import { Button } from '@/components/ui/button';
import { useI18n } from 'vue-i18n';
import { getResumePath } from '@/lib/resume';

const { t, locale } = useI18n();
const lang = computed(() => (locale.value === 'pt' ? 'pt' : 'en'));
const resumePath = computed(() => getResumePath(locale.value));
</script>

<template>
  <section
    id="about"
    class="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
  >
    <div class="absolute inset-0 [background-image:linear-gradient(rgba(63,63,70,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(63,63,70,0.4)_1px,transparent_1px)] [background-size:40px_40px]" />
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(34,211,238,0.12),transparent)]" />
    <div class="relative mx-auto max-w-3xl text-center">
      <p
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :enter="{
          opacity: 1,
          y: 0,
          transition: { duration: 400, delay: 100 },
        }"
        class="mb-3 font-mono text-sm text-cyan-400"
      >
        {{ personal.title[lang] }}
      </p>
      <h1
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :enter="{
          opacity: 1,
          y: 0,
          transition: { duration: 400, delay: 200 },
        }"
        class="mb-4 text-5xl font-bold tracking-tight text-zinc-50 sm:text-6xl"
      >
        {{ personal.name }}
      </h1>
      <p
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :enter="{
          opacity: 1,
          y: 0,
          transition: { duration: 400, delay: 300 },
        }"
        class="mx-auto mb-10 max-w-xl text-lg text-zinc-400"
      >
        {{ personal.tagline[lang] }}
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :enter="{
          opacity: 1,
          y: 0,
          transition: { duration: 400, delay: 400 },
        }"
        class="flex flex-wrap items-center justify-center gap-4"
      >
        <Button
          as-child
          class="bg-cyan-500 font-medium text-zinc-950 hover:bg-cyan-400"
        >
          <a href="#contact">
            <Mail :size="16" class="mr-2" />
            {{ t('hero.cta_contact') }}
          </a>
        </Button>
        <Button
          as-child
          variant="outline"
          class="border-zinc-700 bg-transparent text-zinc-300 hover:border-zinc-500 hover:text-zinc-50"
        >
          <a :href="personal.github" target="_blank" rel="noopener noreferrer">
            <GitHubIcon :size="16" class="mr-2" />
            {{ t('hero.cta_github') }}
          </a>
        </Button>

        <Button
          as-child
          variant="outline"
          class="border-zinc-700 bg-transparent text-zinc-300 hover:border-zinc-500 hover:text-zinc-50"
        >
          <a :href="resumePath" download>
            <Download :size="16" class="mr-2" />
            {{ t('hero.cta_cv') }}
          </a>
        </Button>
      </div>
    </div>
  </section>
</template>
