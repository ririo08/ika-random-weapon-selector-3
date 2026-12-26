<script setup lang="ts">
import type { Weapon } from '~/types/Weapon'
import weaponsCsv from '~~/weapon.csv?raw'

interface Props {
  isStream: boolean
}

const props = withDefaults(defineProps<Props>(), { isStream: false })
const { baseURL } = useRuntimeConfig().app

const parseWeaponCsv = (csv: string): Weapon[] => {
  const [headerLine, ...rows] = csv.trim().split('\n')
  if (!headerLine) return []
  const headers = headerLine.split(',').map((h) => h.trim())
  return rows
    .map((line) => {
      const values = line.trim().split(',')
      return Object.fromEntries(
        headers.map((h, i) => [h, values[i]?.trim() ?? ''])
      ) as unknown as Weapon
    })
    .filter((row) => row.Category && row.Name && row.FileName)
}

const allWeapons: Weapon[] = parseWeaponCsv(weaponsCsv)

const categories = ref<string[]>([
  'シューター',
  'ローラー',
  'チャージャー',
  'スロッシャー',
  'スピナー',
  'マニューバー',
  'シェルター',
  'ブラスター',
  'フデ',
  'ストリンガー',
  'ワイパー',
])

const selectedCategories = ref<string[]>([...categories.value])

const weaponList = computed(() =>
  allWeapons.filter((weapon) => selectedCategories.value.includes(weapon.Category))
)
const categoryCounts = Object.fromEntries(
  categories.value.map((category) => [
    category,
    allWeapons.filter((weapon) => weapon.Category === category).length,
  ])
)

const selectedWeapon = ref<Weapon>({
  Category: '',
  Name: 'オススメ武器をピックアップ！',
  FileName: 'default.png',
})

const drawWeapon = () => {
  if (weaponList.value.length === 0) return
  const randomNumber = Math.floor(Math.random() * weaponList.value.length)
  const pickedWeapon = weaponList.value[randomNumber]
  if (!pickedWeapon) return
  selectedWeapon.value = pickedWeapon
}

const toggleCategory = (category: string, checked: boolean) => {
  selectedCategories.value = categories.value.filter((item) =>
    item === category ? checked : selectedCategories.value.includes(item)
  )
}

const addAllCategory = () => {
  selectedCategories.value = [...categories.value]
}

const removeAllCategory = () => {
  selectedCategories.value = []
}
</script>

<template>
  <div v-if="props.isStream" class="stream-selector">
    <div class="weapon-box is-stream">
      <img
        class="weapon-image"
        :src="`${baseURL}images/${selectedWeapon.FileName}`"
        :alt="selectedWeapon.Name"
      />
      <div class="title-box">
        <p class="title">{{ selectedWeapon.Name }}</p>
      </div>
    </div>
    <div class="select-box">
      <button @click="drawWeapon">ランダム生成</button>
      <div v-for="category in categories" :key="category">
        <input
          v-model="selectedCategories"
          type="checkbox"
          :id="`stream-${category}`"
          :value="category"
        />
        <label :for="`stream-${category}`">{{ category }}</label>
      </div>
      <div class="buttons">
        <button @click="addAllCategory">全てチェック</button>
        <button @click="removeAllCategory">全て外す</button>
      </div>
    </div>
  </div>
  <div v-else class="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
    <UCard class="rounded-3xl shadow-sm" :ui="{ body: 'p-4 sm:p-6', header: 'px-4 py-4 sm:px-6' }">
      <template #header>
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-dices" class="size-5 text-violet-600" />
            <h2 class="font-bold text-slate-900">抽選結果</h2>
          </div>
          <UBadge :color="selectedWeapon.Category ? 'primary' : 'neutral'" variant="subtle" size="lg" :class="selectedWeapon.Category ? 'text-violet-800' : ''">
            {{ selectedWeapon.Category || '抽選前' }}
          </UBadge>
        </div>
      </template>

      <div class="result-stage relative isolate flex flex-col items-center overflow-hidden rounded-2xl px-4 py-6 text-center sm:px-6 sm:py-8" aria-live="polite">
        <div class="absolute -z-10 -top-20 -left-16 h-56 w-56 rotate-12 rounded-[40%_60%_55%_45%] bg-violet-200/60" aria-hidden="true" />
        <div class="absolute -z-10 -right-16 -bottom-20 h-52 w-52 -rotate-12 rounded-[58%_42%_48%_52%] bg-lime-200/75" aria-hidden="true" />
        <div class="rounded-3xl border border-violet-200 bg-white p-3 shadow-sm">
          <img
            class="size-44 sm:size-52 object-contain"
            :src="`${baseURL}images/${selectedWeapon.FileName}`"
            :alt="selectedWeapon.Name"
            width="256"
            height="256"
          />
        </div>
        <p class="mt-4 text-xs font-bold tracking-[0.2em] text-violet-700">YOUR WEAPON</p>
        <p data-testid="weapon-name" class="mt-2 max-w-full break-words text-xl leading-relaxed font-black text-slate-900 sm:text-2xl">
          {{ selectedWeapon.Name }}
        </p>
      </div>

      <UButton
        block
        size="xl"
        color="primary"
        icon="i-lucide-shuffle"
        class="mt-4 justify-center bg-violet-700 py-3 font-bold text-white hover:bg-violet-800 active:bg-violet-900 disabled:bg-violet-200 disabled:text-violet-700"
        :disabled="weaponList.length === 0"
        @click="drawWeapon"
      >
        ランダム生成
      </UButton>
      <p class="mt-3 text-center text-sm text-slate-500">
        {{ weaponList.length > 0 ? `対象の${weaponList.length}種類から抽選します。` : 'ブキの種類を1つ以上選んでください。' }}
      </p>
    </UCard>

    <UCard class="rounded-3xl shadow-sm" :ui="{ body: 'p-4 sm:p-6', header: 'px-4 py-4 sm:px-6' }">
      <template #header>
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-list-filter" class="size-5 text-violet-600" />
            <h2 class="font-bold text-slate-900">ブキの種類</h2>
          </div>
          <UBadge color="neutral" variant="subtle">
            {{ selectedCategories.length }} / {{ categories.length }} 種類
          </UBadge>
        </div>
      </template>

      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-xs font-semibold text-slate-500">抽選対象</p>
          <p class="mt-1 text-3xl leading-none font-black tabular-nums text-violet-700" aria-live="polite">
            {{ weaponList.length }} <span class="text-sm font-semibold text-slate-500">/ {{ allWeapons.length }} ブキ</span>
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <UButton size="sm" color="primary" variant="soft" icon="i-lucide-list-checks" class="text-violet-800" @click="addAllCategory">
            全てチェック
          </UButton>
          <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-x" @click="removeAllCategory">
            全て外す
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
        <div
          v-for="category in categories"
          :key="category"
          class="flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-3 transition-colors"
          :class="selectedCategories.includes(category) ? 'border-violet-200 bg-violet-50/70' : 'border-slate-200 bg-white'"
        >
          <UCheckbox
            :model-value="selectedCategories.includes(category)"
            :label="category"
            size="md"
            :ui="{ label: 'font-semibold text-slate-800' }"
            @update:model-value="toggleCategory(category, $event === true)"
          />
          <span class="shrink-0 text-xs font-medium tabular-nums text-slate-500" aria-hidden="true">{{ categoryCounts[category] }}</span>
        </div>
      </div>
      <p class="mt-4 text-xs leading-relaxed text-slate-500">
        チェックした種類のブキだけがランダム生成の対象になります。
      </p>
    </UCard>
  </div>
</template>

<style scoped>
.result-stage {
  background: linear-gradient(148deg, #f5f3ff, #fafafa 55%, #f7fee7);
}

.stream-selector button,
.stream-selector input[type='checkbox'] {
  all: revert;
}

.weapon-box {
  display: flex;
  justify-content: center;
  align-items: center;
}
.weapon-image {
  width: 150px;
  height: 150px;
  border-radius: 15px;
  box-sizing: content-box;
  border: 2px solid gray;
  background-color: white;
}
.title-box {
  width: 600px;
  margin-left: 10px;
}
.title {
  font-family: 'Dela Gothic One', cursive;
  color: white;
  font-size: 40px;
  margin: 0;
  text-shadow: black 2px 0px, black -2px 0px, black 0px -2px, black 0px 2px,
    black 2px 2px, black -2px 2px, black 2px -2px, black -2px -2px,
    black 1px 2px, black -1px 2px, black 1px -2px, black -1px -2px,
    black 2px 1px, black -2px 1px, black 2px -1px, black -2px -1px,
    #6b6b6b 4px 4px 6px;
}

.select-box {
  margin-top: 2rem;
}

.is-stream {
  justify-content: left;
}
</style>
