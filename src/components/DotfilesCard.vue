<script lang="ts" setup>
import { ExternalLink } from 'lucide-vue-next';
import ArchIcon from './Icons/ArchIcon.vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const DOTFILES_URL = import.meta.env.VITE_DOTFILES_REPO_URL as string;
const visible = import.meta.env.VITE_SHOW_DOTFILES === 'true';
</script>

<template>
  <a
    v-if="visible"
    :href="DOTFILES_URL"
    target="_blank"
    rel="noopener noreferrer"
    class="group flex items-center gap-4 rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-4 transition-colors hover:border-cyan-400/50 hover:bg-zinc-900"
  >
    <div class="shrink-0 rounded-md bg-zinc-800 p-2 text-cyan-400 transition-colors group-hover:bg-cyan-400/10">
      <ArchIcon class="size-5" />
    </div>

    <div class="min-w-0 flex-1">
      <p class="text-sm font-medium text-zinc-50">{{ t('dotfiles.title') }}</p>
      <p class="mt-0.5 text-xs text-zinc-500">{{ t('dotfiles.description') }}</p>
    </div>

    <ExternalLink :size="14" class="shrink-0 text-zinc-600 transition-colors group-hover:text-cyan-400" />
  </a>
</template>
