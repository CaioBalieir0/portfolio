<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { Button } from '@/components/ui/button';

const { t, locale } = useI18n();

const NAV_LINKS = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.certificates', href: '#certificates' },
  { key: 'nav.contact', href: '#contact' },
] as const;

function toggleLang() {
  const next = locale.value === 'pt' ? 'en' : 'pt';
  locale.value = next;
  localStorage.setItem('portfolio-lang', next);
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm"
  >
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a
        href="#"
        class="font-mono text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
      >
        caio.dev
      </a>
      <ul class="hidden items-center gap-6 md:flex">
        <li
          v-for="{ key, href } in NAV_LINKS"
          :key="key"
        >
          <a
            :href="href"
            class="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
          >
            {{ t(key) }}
          </a>
        </li>
      </ul>

      <Button
        variant="outline"
        size="sm"
        class="border-zinc-700 bg-transparent font-mono text-xs text-zinc-400 hover:border-zinc-500 hover:text-zinc-50"
        @click="toggleLang"
      >
        {{ locale === 'pt' ? 'EN' : 'PT' }}
      </Button>
    </nav>
  </header>
</template>
