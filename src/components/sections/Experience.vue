<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { experience } from '@/data/experience';
import { Badge } from '@/components/ui/badge';
import AnimatedSection from '../AnimatedSection.vue';
import { computed } from 'vue';

const { t, locale } = useI18n();
const lang = computed(() => (locale.value === 'pt' ? 'pt' : 'en'));
</script>

<template>
  <section id="experience" class="bg-zinc-900/30 px-6 py-24">
    <div class="mx-auto max-w-4xl">
      <AnimatedSection :delay="0.2">
        <h2 class="mb-12 text-3xl font-bold text-zinc-50">
          {{ t('experience.title') }}
          <span class="ml-2 text-cyan-400">.</span>
        </h2>
      </AnimatedSection>

      <div class="relative">
        <div
          class="absolute top-0 bottom-0 left-0 w-px bg-zinc-800 md:left-[7px]"
        />

        <div class="space-y-10 pl-6 md:pl-10">
          <AnimatedSection
            v-for="(entry, index) in experience"
            :key="index"
            :delay="0.3 + index * 0.1"
          >
            <div class="relative">
              <div
                class="absolute top-1.5 -left-[27px] h-3 w-3 rounded-full border-2 border-cyan-400 bg-zinc-950 md:-left-[31px]"
              />
              <div
                class="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h3 class="font-semibold text-zinc-50">
                    {{ entry.company }}
                  </h3>
                  <p class="text-sm text-cyan-400">
                    {{ entry.role[lang] }}
                  </p>
                </div>
                <span class="shrink-0 font-mono text-xs text-zinc-500">
                  {{ entry.period.start }} –
                  {{ entry.period.end ?? t('experience.present') }}
                </span>
              </div>

              <p class="mb-4 text-sm leading-relaxed text-zinc-400">
                {{ entry.description[lang] }}
              </p>

              <div
                v-if="entry.technologies.length > 0"
                class="flex flex-wrap gap-2"
              >
                <Badge
                  v-for="tech in entry.technologies"
                  :key="tech"
                  variant="outline"
                  class="border-zinc-700 font-mono text-xs text-zinc-400"
                >
                  {{ tech }}
                </Badge>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  </section>
</template>
