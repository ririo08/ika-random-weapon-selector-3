<template>
  <main class="min-h-screen bg-muted">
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
        />
      </div>

      <Selecter :is-stream="false" />
    </UContainer>
  </main>
</template>
