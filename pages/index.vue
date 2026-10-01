<template>
  <div id="wrapper">
    <header>
      <h1 class="logo">
        <NuxtLink to="/"><img src="/images/amason-logo.png" alt="ロゴ" /></NuxtLink>
      </h1>
      <nav id="header-nav">
        <ul>
          <li><a href="#" @click.prevent="onClick">ログイン</a></li>
          <li><a href="#" @click.prevent="onClick">カテゴリー</a></li>
          <li>
            <NuxtLink to="/cart" id="nav-a">カート<span v-if="cartCount">({{ cartCount }})</span></NuxtLink>
          </li>
        </ul>
      </nav>
    </header>
    <article>
      <!-- 検索欄 -->
      <section>
        <form @submit.prevent="onSearch">
          <input v-model="searchQuery" type="text" placeholder="検索..." />
          <input type="submit" value="検索" />
        </form>
      </section>
      <!-- イメージ画像 -->
      <section>
        <div id="screenshot" style="max-width: 100%; max-height: 550px; overflow: hidden;">
          <transition name="fade" mode="out-in">
            <img :src="images[currentImageIndex]" :key="currentImageIndex" style="width: 100%; height: auto;" />
          </transition>
        </div>
      </section>
      <section>
        <div class="shopbox">
          <template v-for="category in categories" :key="category.id">
            <h2>{{ category.name }}</h2>
            <div :class="category.class">
              <div v-for="product in filteredProducts(category.id)" :key="product.id" id="clickarea" class="product">
                <NuxtLink :to="productLink(product)">
                  <img :src="`/images/shopimages/${product.image}`" :alt="product.name" />
                  <h2 id="name-product">{{ product.name }}</h2>
                </NuxtLink>
                <p id="summary-product">説明<br />{{ product.summary }}</p>
                <p id="price-product">価格: {{ product.price.toLocaleString() }}円</p>
              </div>
            </div>
          </template>
        </div>
      </section>
    </article>
    <footer>
      <div class="top">
        <p id="top" @click="scrollToTop">トップに戻る</p>
      </div>
      <h2>Amason</h2>
      <p>Copyright 2026 S.Iwami All rights</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: number
  name: string
  category_id: number
  category_name: string
  price: number
  image: string
  summary: string
}

const onClick = () => {
  alert('この機能は未実装です')
}

const { data: productsData, error } = await useFetch<Product[]>('/api/products')
const products = computed(() => productsData.value ?? [])

const categories = [
  { id: 100, name: '家具', class: 'product-list' },
  { id: 1000, name: '電化製品', class: 'product-list2' },
  { id: 10000, name: '食品', class: 'product-list3' },
  { id: 100000, name: 'ゲーム', class: 'product-list4' },
  { id: 1000000, name: '映像', class: 'product-list5' },
  { id: 10000000, name: 'おもちゃ', class: 'product-list6' }
]

const images = [
  '/images/screenshot1.jpg',
  '/images/screenshot2.jpg',
  '/images/screenshot3.jpg'
]
const currentImageIndex = ref(0)
const searchQuery = ref('')
const cartCount = ref(0) // カート数はストアやlocalStorageで管理推奨

const filteredProducts = (categoryId: number) => {
  return products.value.filter(p => p.category_id === categoryId)
}

const productLink = (product: Product) => {
  return `/shop?id=${product.id}`
}

const onSearch = () => {
  // 検索処理（ルーターで検索ページに遷移など）
  // router.push({ path: '/search', query: { q: searchQuery.value } })
  alert('検索機能は未実装です')
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  setInterval(() => {
    currentImageIndex.value = (currentImageIndex.value + 1) % images.length
  }, 5000)
})
</script>

<style scoped>
/* 必要に応じてCSSを移植・調整 */
</style>