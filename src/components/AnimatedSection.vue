<script lang="ts" setup>
interface Props {
  class?: string;
  delay?: number;
}

const props = withDefaults(defineProps<Props>(), {
  class: undefined,
  delay: 0,
});
</script>

<template>
  <div
    v-motion
    :initial="{ opacity: 0, y: 24 }"
    :visibleOnce="{
      opacity: 1,
      y: 0,
      transition: {
        duration: 500,
        ease: 'easeOut',
        delay,
      },
    }"
    :class="props.class"
  >
    <slot />
  </div>
</template>
