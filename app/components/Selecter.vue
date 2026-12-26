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
  <UCard
    v-else
    variant="outline"
    class="rounded-lg bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] ring-[#e0e0e0]"
    :ui="{ body: 'p-0 sm:p-0' }"
  >
    <div class="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <section aria-labelledby="result-heading" class="flex min-w-0 flex-col p-4 sm:p-6 lg:p-8">
        <h2 id="result-heading" class="text-[20px]/[26px] font-semibold">抽選結果</h2>

        <div class="flex min-w-0 flex-1 flex-col items-center justify-center px-1 pt-6 pb-6 text-center sm:pt-8 sm:pb-8" aria-live="polite">
          <div class="grid size-52 place-items-center rounded-lg border border-[#ededed] bg-[#fafafa] sm:size-60">
            <img
              class="size-48 object-contain sm:size-56"
              :class="{ 'scale-75 opacity-45': !selectedWeapon.Category }"
              :src="`${baseURL}images/${selectedWeapon.FileName}`"
              :alt="selectedWeapon.Category ? selectedWeapon.Name : ''"
              width="256"
              height="256"
            />
          </div>
          <p class="mt-5 text-xs/4 font-medium text-[#616161]">
            {{ selectedWeapon.Category || '未抽選' }}
          </p>
          <p
            data-testid="weapon-name"
            class="mt-1 grid min-h-16 w-full max-w-full place-items-center break-words text-[24px]/8 font-semibold sm:min-h-9 sm:text-[28px]/9"
          >
            {{ selectedWeapon.Category ? selectedWeapon.Name : 'ブキを抽選しましょう' }}
          </p>
        </div>

        <div class="flex flex-col items-center gap-2">
          <UButton
            size="xl"
            color="primary"
            icon="i-lucide-shuffle"
            class="min-h-12 w-full justify-center rounded-md py-3 font-semibold text-white hover:bg-[#115ea3] active:bg-[#0c3b5e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] disabled:bg-[#e0e0e0] disabled:text-[#616161] disabled:opacity-100 sm:max-w-[256px]"
            :disabled="weaponList.length === 0"
            @click="drawWeapon"
          >
            ランダム生成
          </UButton>
          <p class="text-center text-sm/5 text-[#616161]">
            {{ weaponList.length > 0 ? `${weaponList.length}種類のブキから抽選` : 'ブキの種類を1つ以上選んでください。' }}
          </p>
        </div>
      </section>

      <section aria-labelledby="filters-heading" class="min-w-0 border-t border-[#e0e0e0] p-4 sm:p-6 lg:border-t-0 lg:border-l lg:p-8">
        <div class="flex items-center justify-between gap-2">
          <h2 id="filters-heading" class="text-[20px]/[26px] font-semibold">ブキの種類</h2>
          <p class="shrink-0 text-xs/4 tabular-nums text-[#616161]">
            {{ selectedCategories.length }} / {{ categories.length }} 選択中
          </p>
        </div>
        <p class="mt-2 text-sm/5 text-[#616161]">
          抽選に含めたいブキの種類にチェックを入れてください。
        </p>

        <div class="mt-5 flex items-center gap-2 rounded-md bg-[#f5f5f5] px-4 py-3" aria-live="polite">
          <p class="flex-1 text-sm/5 font-medium">抽選対象のブキ</p>
          <p class="flex items-baseline gap-1 tabular-nums">
            <span class="text-[24px]/8 font-semibold">{{ weaponList.length }}</span>
            <span class="text-sm/5 text-[#616161]">/ {{ allWeapons.length }}</span>
          </p>
        </div>

        <div class="mt-3 mb-1 flex flex-wrap items-center gap-2">
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            class="min-h-11 rounded-md px-3 font-medium"
            @click="addAllCategory"
          >
            全てチェック
          </UButton>
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            class="min-h-11 rounded-md px-3 font-medium"
            @click="removeAllCategory"
          >
            全て外す
          </UButton>
        </div>

        <fieldset class="grid grid-cols-1 gap-x-3 min-[360px]:grid-cols-2" aria-labelledby="filters-heading">
          <UCheckbox
            v-for="category in categories"
            :key="category"
            :model-value="selectedCategories.includes(category)"
            :label="category"
            :aria-label="`${category}、${categoryCounts[category]}ブキ`"
            size="md"
            class="min-h-11 min-w-0 items-center rounded-md px-2 transition-colors hover:bg-[#f5f5f5]"
            :ui="{
              root: 'items-center',
              container: 'items-center',
              base: 'rounded-sm focus-visible:ring-[#242424] focus-visible:ring-offset-2',
              wrapper: 'min-w-0 flex-1',
              label: 'flex min-h-11 cursor-pointer items-center justify-between gap-1 text-sm font-normal text-[#242424]',
            }"
            @update:model-value="toggleCategory(category, $event === true)"
          >
            <template #label>
              <span>{{ category }}</span>
              <span class="shrink-0 text-xs/4 text-[#616161] tabular-nums" aria-hidden="true">{{ categoryCounts[category] }}</span>
            </template>
          </UCheckbox>
        </fieldset>
      </section>
    </div>
  </UCard>
</template>

<style scoped>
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
