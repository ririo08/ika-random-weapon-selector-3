<script setup lang="ts">
import type { CheckboxGroupItem } from '@nuxt/ui'
import type { Weapon } from '~/types/Weapon'
import { allCategories, categoriesFromQuery, categoriesToQuery, weaponFromQuery } from '~/utils/selectorState'
import weaponsCsv from '~~/weapon.csv?raw'

interface Props {
  isStream: boolean
}

const props = withDefaults(defineProps<Props>(), { isStream: false })
const { baseURL } = useRuntimeConfig().app
const route = useRoute()
const router = useRouter()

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

const categories = allCategories

const selectedCategories = ref<string[]>([...categories])

const weaponList = computed(() =>
  allWeapons.filter((weapon) => selectedCategories.value.includes(weapon.Category))
)
const categoryCounts = Object.fromEntries(
  categories.map((category) => [
    category,
    allWeapons.filter((weapon) => weapon.Category === category).length,
  ])
)

const categoryItems = categories.map((category) => ({
  label: category,
  value: category,
  count: categoryCounts[category],
})) satisfies CheckboxGroupItem[]

const initialWeapon: Weapon = {
  Category: '',
  Name: 'オススメ武器をピックアップ！',
  FileName: 'default.png',
}

const selectedWeapon = ref<Weapon>(initialWeapon)
const hasMounted = ref(false)
const announcement = ref('')
let drawCount = 0

const restoreUrlState = () => {
  if (props.isStream) return
  const nextCategories = categoriesFromQuery(route.query.categories)
  if (nextCategories.join(',') !== selectedCategories.value.join(',')) {
    selectedCategories.value = nextCategories
  }
  const nextWeapon = weaponFromQuery(allWeapons, route.query.weapon) ?? initialWeapon
  if (selectedWeapon.value.FileName !== nextWeapon.FileName) {
    selectedWeapon.value = nextWeapon
    announcement.value = nextWeapon.Category ? `抽選結果：${nextWeapon.Name}` : '未抽選'
  }
}

const syncUrlState = () => {
  if (props.isStream || !hasMounted.value) return
  const query = { ...route.query }
  const filters = categoriesToQuery(selectedCategories.value)
  if (filters === undefined) delete query.categories
  else query.categories = filters
  if (selectedWeapon.value.Category) query.weapon = selectedWeapon.value.FileName
  else delete query.weapon
  void router.push({ query, hash: route.hash })
}

// A statically generated page hydrates the default state first, then restores
// the URL on the client without replacing or remounting the control elements.
onMounted(() => {
  restoreUrlState()
  hasMounted.value = true
})
watch(() => route.query, () => {
  if (hasMounted.value) restoreUrlState()
})

const updateCategories = (value: string[]) => {
  selectedCategories.value = categories.filter((category) => value.includes(category))
  syncUrlState()
}

const drawWeapon = () => {
  if (weaponList.value.length === 0) return
  const randomNumber = Math.floor(Math.random() * weaponList.value.length)
  const pickedWeapon = weaponList.value[randomNumber]
  if (!pickedWeapon) return
  selectedWeapon.value = pickedWeapon
  if (!props.isStream) {
    announcement.value = `抽選結果：${pickedWeapon.Name}、${++drawCount}回目`
    syncUrlState()
  }
}

const addAllCategory = () => {
  updateCategories([...categories])
}

const removeAllCategory = () => {
  updateCategories([])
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
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</p>
    <div class="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
      <div class="shrink-0 rounded-lg bg-elevated p-2">
        <img
          class="size-36 object-contain sm:size-48"
          :src="`${baseURL}images/${selectedWeapon.FileName}`"
          alt=""
          fetchpriority="high"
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
          class="min-h-11 touch-manipulation hover:bg-green-800 active:bg-green-900 dark:hover:bg-green-300 dark:active:bg-green-200 motion-reduce:transition-none sm:w-auto"
          :aria-describedby="weaponList.length === 0 ? 'empty-selection' : undefined"
          :disabled="weaponList.length === 0"
          @click="drawWeapon"
        />
        <p v-if="weaponList.length === 0" id="empty-selection" class="text-sm text-muted">
          ブキの種類を1つ以上選択してください。
        </p>
      </div>
    </div>

    <template #footer>
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <h2 class="font-semibold text-highlighted">ブキの種類</h2>
          <UBadge color="neutral" variant="subtle" role="status" aria-live="polite" aria-atomic="true" class="tabular-nums">
            {{ weaponList.length }} / {{ allWeapons.length }} ブキ
          </UBadge>
        </div>
        <UFieldGroup>
          <UButton
            color="neutral"
            variant="outline"
            label="全てチェック"
            class="min-h-11 touch-manipulation motion-reduce:transition-none"
            @click="addAllCategory"
          />
          <UButton
            color="neutral"
            variant="outline"
            label="全て外す"
            class="min-h-11 touch-manipulation motion-reduce:transition-none"
            @click="removeAllCategory"
          />
        </UFieldGroup>
      </div>

      <UCheckboxGroup
        :model-value="selectedCategories"
        :items="categoryItems"
        @update:model-value="updateCategories"
        variant="card"
        color="neutral"
        aria-label="ブキの種類"
        :ui="{
          fieldset: 'grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-3',
          item: 'min-h-11 touch-manipulation motion-reduce:transition-none',
          wrapper: 'min-w-0 flex-1',
          label: 'flex items-center justify-between gap-1',
        }"
      >
        <template #label="{ item }">
          <span>{{ item.label }}</span>
          <span class="text-xs text-toned tabular-nums">{{ item.count }}</span>
        </template>
      </UCheckboxGroup>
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
