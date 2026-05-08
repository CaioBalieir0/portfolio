<script lang="ts" setup>
import { computed } from 'vue';
import { GraduationCap, Award } from 'lucide-vue-next';
import { Card, CardContent } from '@/components/ui/card';
import { certificates } from '@/data/certificates';
import AnimatedSection from '../AnimatedSection.vue';
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();
const lang = computed(() => (locale.value === 'pt' ? 'pt' : 'en'));
</script>

<template>
  <section id="certificates" class="px-6 py-24">
    <div class="mx-auto max-w-4xl">
      <AnimatedSection>
        <h2 class="mb-12 text-3xl font-bold text-zinc-50">
          {{ t('certificates.title') }}
          <span class="ml-2 text-cyan-400">.</span>
        </h2>
      </AnimatedSection>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatedSection
          v-for="(cert, index) in certificates"
          :key="index"
          :delay="index * 0.1"
        >
          <Card class="h-full border-zinc-800 bg-zinc-900">
            <CardContent class="flex flex-col gap-3 p-5">
              <div class="flex items-start gap-3">
                <div class="shrink-0 rounded-md bg-zinc-800 p-2 text-cyan-400">
                  <GraduationCap v-if="cert.type === 'degree'" :size="16" />
                  <Award v-else :size="16" />
                </div>
                <div>
                  <p class="text-sm leading-snug font-medium text-zinc-50">
                    {{ cert.title[lang] }}
                  </p>
                  <p class="mt-1 text-xs text-zinc-500">
                    {{ cert.institution }}
                  </p>
                </div>
              </div>
              <p class="font-mono text-xs text-zinc-500">
                {{ cert.date }}
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  </section>
</template>
