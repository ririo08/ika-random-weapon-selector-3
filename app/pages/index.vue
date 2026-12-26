<template>
  <div class="selector-page min-h-screen bg-[#f5f5f5] text-[#242424]">
    <header class="border-b border-[#e0e0e0] bg-white">
      <div class="mx-auto flex min-h-16 max-w-[1120px] items-center justify-between gap-2 px-4 sm:px-6">
        <div class="flex items-center gap-2 leading-5 font-semibold">
          <UIcon name="i-lucide-dices" class="size-6 shrink-0 text-primary" />
          <span>Splatoon 3</span>
        </div>
        <UButton
          to="/stream"
          icon="i-lucide-monitor-play"
          color="neutral"
          variant="ghost"
          size="md"
          class="min-h-11 shrink-0 rounded-md px-3 font-medium text-[#424242]"
        >
          配信用ページ
        </UButton>
      </div>
    </header>

    <main class="mx-auto max-w-[1120px] px-4 pt-6 pb-8 sm:px-6 sm:pt-8">
      <header class="mb-6">
        <h1 class="text-[24px]/8 font-semibold sm:text-[28px]/9">
          ランダムブキセレクター
        </h1>
        <p class="mt-2 text-sm/5 text-[#616161]">
          ブキの種類を選んで、次に使うブキをランダムに決めましょう。
        </p>
      </header>

      <Selecter :is-stream="false" />

      <footer class="mt-6 border-t border-[#e0e0e0] pt-4 text-xs/4 text-[#616161]">
        スプラトゥーン3 非公式ファンツール
      </footer>
    </main>
  </div>
</template>

<style scoped>
.selector-page {
  /* Fluent 2: neutral surfaces, one brand accent, platform-native typography. */
  --ui-primary: #0f6cbd;
  font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans JP', sans-serif;
}
</style>
