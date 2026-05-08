<script lang="ts" setup>
import { computed, ref } from 'vue';
import emailjs from 'emailjs-com';
import { Mail, Download, Send } from 'lucide-vue-next';
import GitHubIcon from '../Icons/GitHubIcon.vue';
import LinkedInIcon from '../Icons/LinkedInIcon.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'vue-sonner';
import AnimatedSection from '../AnimatedSection.vue';
import { personal } from '@/data/personal';
import { useI18n } from 'vue-i18n';
import { getResumePath } from '@/lib/resume';

const { t, locale } = useI18n();
const resumePath = computed(() => getResumePath(locale.value));

const sending = ref(false);

async function handleSubmit(e: Event) {
  e.preventDefault();

  sending.value = true;

  const form = e.target as HTMLFormElement;

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    );

    toast.success(t('contact.success'));

    form.reset();
  } catch (error) {
    console.log(error);
    toast.error(t('contact.error'));
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <section id="contact" class="bg-zinc-900/30 px-6 py-24">
    <div class="mx-auto max-w-2xl">
      <AnimatedSection>
        <h2 class="mb-12 text-3xl font-bold text-zinc-50">
          {{ t('contact.title') }}
          <span class="ml-2 text-cyan-400">.</span>
        </h2>
      </AnimatedSection>

      <AnimatedSection :delay="0.1">
        <form class="space-y-5" @submit="handleSubmit">
          <div class="space-y-2">
            <Label for="from_name" class="text-sm text-zinc-300">
              {{ t('contact.name') }}
            </Label>
            <Input
              id="from_name"
              name="from_name"
              required
              class="border-zinc-700 bg-zinc-900 text-zinc-50 placeholder:text-zinc-600 focus-visible:ring-cyan-400"
            />
          </div>

          <div class="space-y-2">
            <Label for="from_email" class="text-sm text-zinc-300">
              {{ t('contact.email') }}
            </Label>
            <Input
              id="from_email"
              name="from_email"
              type="email"
              required
              class="border-zinc-700 bg-zinc-900 text-zinc-50 placeholder:text-zinc-600 focus-visible:ring-cyan-400"
            />
          </div>

          <div class="space-y-2">
            <Label for="message" class="text-sm text-zinc-300">
              {{ t('contact.message') }}
            </Label>
            <Textarea
              id="message"
              name="message"
              :rows="5"
              required
              class="resize-none border-zinc-700 bg-zinc-900 text-zinc-50 placeholder:text-zinc-600 focus-visible:ring-cyan-400"
            />
          </div>

          <Button
            type="submit"
            :disabled="sending"
            class="w-full bg-cyan-500 font-medium text-zinc-950 hover:bg-cyan-400"
          >
            <Send :size="16" class="mr-2" />
            {{ sending ? t('contact.sending') : t('contact.send') }}
          </Button>
        </form>
      </AnimatedSection>

      <AnimatedSection :delay="0.2">
        <div class="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Button
            as-child
            variant="outline"
            size="sm"
            class="border-zinc-700 bg-transparent text-zinc-400 hover:text-zinc-50"
          >
            <a
              :href="personal.github"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon :size="14" class="mr-2" />
              GitHub
            </a>
          </Button>

          <Button
            as-child
            variant="outline"
            size="sm"
            class="border-zinc-700 bg-transparent text-zinc-400 hover:text-zinc-50"
          >
            <a
              :href="personal.linkedin"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon :size="14" class="mr-2" />
              LinkedIn
            </a>
          </Button>

          <Button
            as-child
            variant="outline"
            size="sm"
            class="border-zinc-700 bg-transparent text-zinc-400 hover:text-zinc-50"
          >
            <a :href="`mailto:${personal.email}`">
              <Mail :size="14" class="mr-2" />
              {{ personal.email }}
            </a>
          </Button>

          <Button
            as-child
            variant="outline"
            size="sm"
            class="border-zinc-700 bg-transparent text-zinc-400 hover:text-zinc-50"
          >
            <a :href="resumePath" download>
              <Download :size="14" class="mr-2" />
              {{ t('contact.download_cv') }}
            </a>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  </section>
</template>
