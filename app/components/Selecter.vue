<script setup lang="ts">
import type { CheckboxGroupItem } from '@nuxt/ui'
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

const categoryItems: CheckboxGroupItem[] = categories.value.map((category) => ({
  label: `${category} (${categoryCounts[category]})`,
  value: category,
}))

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
  <UCard v-else>
    <div class="flex flex-col items-center gap-4 sm:flex-row sm:gap-6" aria-live="polite">
      <div class="shrink-0 rounded-lg bg-elevated p-2">
        <img
          class="size-36 object-contain sm:size-48"
          :src="`${baseURL}images/${selectedWeapon.FileName}`"
          :alt="selectedWeapon.Category ? selectedWeapon.Name : ''"
          width="256"
          height="256"
        />
      </div>

      <div class="w-full min-w-0 flex-1 space-y-3 text-center sm:text-left">
        <div class="min-h-6">
          <UBadge
            v-if="selectedWeapon.Category"
            :label="selectedWeapon.Category"
            color="neutral"
            variant="subtle"
          />
        </div>
        <p data-testid="weapon-name" class="grid min-h-16 place-content-center break-words text-2xl font-semibold text-highlighted sm:place-content-start">
          {{ selectedWeapon.Category ? selectedWeapon.Name : '未抽選' }}
        </p>
        <UButton
          block
          size="xl"
          icon="i-lucide-shuffle"
          label="ランダム生成"
          class="sm:w-auto"
          :disabled="weaponList.length === 0"
          @click="drawWeapon"
        />
      </div>
    </div>

    <template #footer>
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <h2 class="font-semibold text-highlighted">ブキの種類</h2>
          <UBadge color="neutral" variant="subtle" aria-live="polite">
            {{ weaponList.length }} / {{ allWeapons.length }} ブキ
          </UBadge>
        </div>
        <UFieldGroup>
          <UButton
            color="neutral"
            variant="outline"
            label="全てチェック"
            @click="addAllCategory"
          />
          <UButton
            color="neutral"
            variant="outline"
            label="全て外す"
            @click="removeAllCategory"
          />
        </UFieldGroup>
      </div>

      <UCheckboxGroup
        v-model="selectedCategories"
        :items="categoryItems"
        variant="card"
        color="neutral"
        aria-label="ブキの種類"
        :ui="{ fieldset: 'grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-3', item: 'min-h-11' }"
      />
    </template>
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
