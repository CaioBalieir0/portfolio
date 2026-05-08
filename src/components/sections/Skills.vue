<script lang="ts" setup>
import { computed } from 'vue';
import { Badge } from '@/components/ui/badge';
import AnimatedSection from '../AnimatedSection.vue';
import { skillCategories } from '@/data/skills';
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();
const lang = computed(() => (locale.value === 'pt' ? 'pt' : 'en'));
</script>

<template>
  <section id="skills" class="bg-zinc-900/30 px-6 py-24">
    <div class="mx-auto max-w-5xl">
      <AnimatedSection>
        <h2 class="mb-12 text-3xl font-bold text-zinc-50">
          {{ t('skills.title') }}
          <span class="ml-2 text-cyan-400">.</span>
        </h2>
      </AnimatedSection>

      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatedSection
          v-for="(category, index) in skillCategories"
          :key="index"
          :delay="index * 0.05"
        >
          <div>
            <h3
              class="mb-4 text-xs font-semibold tracking-widest text-zinc-500 uppercase"
            >
              {{ category.name[lang] }}
            </h3>
            <div class="flex flex-wrap gap-2">
              <Badge
                v-for="skill in category.skills"
                :key="skill"
                variant="outline"
                class="border-zinc-700 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-400"
              >
                {{ skill }}
              </Badge>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
</template>
