<script lang="ts" setup>
import { computed } from 'vue';
import { Code2 } from 'lucide-vue-next';
import GitHubIcon from '../Icons/GitHubIcon.vue';
import { Button } from '@/components/ui/button';
import AnimatedSection from '../AnimatedSection.vue';
import { useGitHubRepos } from '@/hooks/useGitHubRepos';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { highlightedProjects } from '@/data/projects';
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();
const lang = computed(() => (locale.value === 'pt' ? 'pt' : 'en'));
const { data: repos, isLoading, isError } = useGitHubRepos();
const featured = computed(() =>
  highlightedProjects.map((meta) => ({
    meta,
    repo: repos.value?.find((r) => r.name === meta.slug),
  })),
);

const cards = computed(() =>
  featured.value.map(({ meta, repo }, index) => ({
    meta,
    repo,
    index,
    description: meta.description?.[lang.value] ?? repo?.description ?? '',
    repoUrl: repo?.html_url ?? `https://github.com/CaioBalieir0/${meta.slug}`,
  })),
);
</script>

<template>
  <section id="projects" class="px-6 py-24">
    <div class="mx-auto max-w-7xl">
      <AnimatedSection>
        <h2 class="mb-12 text-3xl font-bold text-zinc-50">
          {{ t('projects.title') }}
          <span class="ml-2 text-cyan-400">.</span>
        </h2>
      </AnimatedSection>

      <p v-if="isLoading" class="text-sm text-zinc-500">
        {{ t('projects.loading') }}
      </p>
      <p v-if="isError" class="text-sm text-zinc-500">
        {{ t('projects.error') }}
      </p>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatedSection
          v-for="{ meta, repo, index, description, repoUrl } in cards"
          :key="meta.slug"
          :delay="index * 0.1"
        >
          <Card
            class="flex h-full flex-col border-zinc-800 bg-zinc-900 transition-colors duration-300 hover:border-cyan-400/50"
          >
            <div v-if="meta.screenshot" class="overflow-hidden rounded-t-lg">
              <img
                :src="meta.screenshot"
                :alt="meta.slug"
                class="h-36 w-full object-cover"
              />
            </div>

            <CardHeader class="pb-3">
              <CardTitle class="font-mono text-sm text-zinc-50">
                {{ meta.slug }}
              </CardTitle>
            </CardHeader>

            <CardContent class="flex-1 pb-3">
              <p class="text-xs leading-relaxed text-zinc-400">
                {{ description }}
              </p>
            </CardContent>

            <CardFooter class="flex items-center justify-between pt-0">
              <div class="flex items-center gap-3 text-xs text-zinc-500">
                <span v-if="repo?.language" class="flex items-center gap-1">
                  <Code2 :size="12" />
                  {{ repo?.language }}
                </span>
              </div>

              <Button
                as-child
                variant="ghost"
                size="sm"
                class="h-auto p-0 text-xs text-cyan-400 hover:bg-transparent hover:text-cyan-300"
              >
                <a :href="repoUrl" target="_blank" rel="noopener noreferrer">
                  <GitHubIcon :size="14" class="mr-1" />
                  {{ t('projects.view_github') }}
                </a>
              </Button>
            </CardFooter>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  </section>
</template>
