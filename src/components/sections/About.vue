<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { personal } from '@/data/personal';
import AnimatedSection from '../AnimatedSection.vue';
import DotfilesCard from '../DotfilesCard.vue';
import { computed } from 'vue';

const { t, locale } = useI18n();
const lang = computed(() => (locale.value === 'pt' ? 'pt' : 'en'));
</script>

<template>
  <section id="about" class="px-6 py-24">
    <div class="mx-auto max-w-4xl">
      <AnimatedSection>
        <h2 class="mb-12 text-3xl font-bold text-zinc-50">
          {{ t('about.title') }}
          <span class="ml-2 text-cyan-400">.</span>
        </h2>
      </AnimatedSection>

      <div class="grid gap-12 md:grid-cols-2">
        <AnimatedSection :delay="0.1">
          <p class="leading-relaxed text-zinc-400">
            {{ personal.bio[lang] }}
          </p>
        </AnimatedSection>

        <AnimatedSection :delay="0.2">
          <h3
            class="mb-5 text-sm font-semibold tracking-widest text-zinc-500 uppercase"
          >
            {{ t('about.curiosities_title') }}
          </h3>
          <ul class="space-y-3">
            <li
              v-for="c in personal.curiosities"
              :key="c.label[lang]"
              class="flex items-center gap-3 text-zinc-400"
            >
              <component :is="c.icon" class="size-7 text-cyan-400" />
              <span>{{ c.label[lang] }}</span>
            </li>
          </ul>
        </AnimatedSection>
      </div>

      <AnimatedSection :delay="0.3" class="mt-10">
        <DotfilesCard />
      </AnimatedSection>
    </div>
  </section>
</template>
