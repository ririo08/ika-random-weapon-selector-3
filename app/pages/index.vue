<script setup lang="ts">
useHead({
  meta: [
    { name: 'theme-color', content: '#f8fafc', media: '(prefers-color-scheme: light)', key: 'theme-light' },
    { name: 'theme-color', content: '#0f172a', media: '(prefers-color-scheme: dark)', key: 'theme-dark' },
  ],
})
</script>

<template>
  <main class="selector-page min-h-screen bg-muted">
    <a href="#selector-content" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-md focus:bg-default focus:px-4 focus:py-3 focus:text-highlighted focus-visible:outline-2 focus-visible:outline-primary">
      抽選へ移動
    </a>
    <UContainer class="max-w-3xl space-y-4 py-6 sm:space-y-6 sm:py-10">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h1 class="text-xl font-semibold text-highlighted sm:text-2xl">
          ランダムブキセレクター
        </h1>
        <UButton
          to="/stream"
          icon="i-lucide-monitor-play"
          color="neutral"
          variant="ghost"
          label="配信用ページ"
          class="min-h-11 touch-manipulation motion-reduce:transition-none"
        />
      </div>

      <section id="selector-content" tabindex="-1" aria-label="ブキ抽選" class="scroll-mt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        <Selecter :is-stream="false" />
      </section>
    </UContainer>
  </main>
</template>

<style scoped>
/* Keep the Nuxt UI primary token, using a darker shade for white CTA text. */
.selector-page {
  --ui-primary: var(--color-green-700);
  -webkit-tap-highlight-color: color-mix(in srgb, var(--ui-primary) 20%, transparent);
}

/* Use a lighter primary on the dark palette for accessible inverted text. */
:global(.dark .selector-page) {
  --ui-primary: var(--color-green-400);
}
</style>
