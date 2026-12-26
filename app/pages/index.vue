<template>
  <main class="min-h-screen bg-slate-50 text-slate-900">
    <div class="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
      <header class="hero relative isolate overflow-hidden rounded-3xl px-5 py-7 text-white shadow-lg sm:px-9 sm:py-9">
        <div class="absolute -top-14 -right-10 -z-10 h-48 w-48 rotate-12 rounded-[40%_60%_45%_55%] bg-lime-300/20 sm:h-64 sm:w-64" aria-hidden="true" />
        <div class="absolute -right-28 -bottom-24 -z-10 h-56 w-72 -rotate-12 rounded-[42%_58%_40%_60%] bg-fuchsia-400/25 sm:h-64 sm:w-96" aria-hidden="true" />
        <div class="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div class="mb-3 flex items-center gap-2">
              <UBadge color="neutral" variant="solid" class="bg-lime-300 px-2.5 text-slate-900 font-bold tracking-widest">SPLATOON 3</UBadge>
              <span class="text-xs font-semibold tracking-widest text-violet-100">RANDOM WEAPON SELECTOR</span>
            </div>
            <h1 class="text-2xl leading-relaxed font-black sm:text-4xl">
              ランダムブキセレクター
            </h1>
            <p class="mt-2 max-w-xl text-sm leading-relaxed text-violet-100 sm:text-base">
              今日はどのブキで遊ぶ？ 好きな種類を選んで、ランダムにブキを決めよう！
            </p>
          </div>
          <UButton
            to="/stream"
            icon="i-lucide-monitor-play"
            trailing-icon="i-lucide-chevron-right"
            color="neutral"
            variant="solid"
            size="lg"
            class="shrink-0 bg-white/95 text-slate-900 hover:bg-white"
          >
            配信用ページ
          </UButton>
        </div>
      </header>

      <div class="mt-5 sm:mt-7">
        <Selecter :is-stream="false" />
      </div>

      <footer class="mt-7 text-center text-xs leading-relaxed text-slate-500">
        スプラトゥーン3の非公式ファンツールです。
      </footer>
    </div>
  </main>
</template>

<style scoped>
.hero {
  background: linear-gradient(122deg, #24204a 10%, #5333a1 64%, #7c3aed 100%);
}
</style>
