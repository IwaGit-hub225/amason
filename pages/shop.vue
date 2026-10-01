<template>
  <div id="wrapper">
    <header>
      <h1 class="logo"><NuxtLink to="/"><img src="/images/amason-logo.png" alt="ロゴ" /></NuxtLink></h1>
      <nav id="header-nav">
        <ul>
          <li><a href="#" @click.prevent="onClick">ログイン</a></li>
          <li><a href="#" @click.prevent="onClick">カテゴリー</a></li>
          <li>
            <NuxtLink to="/cart" id="nav-a">
              カート<span v-if="cartCount">({{ cartCount }})</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <div class="div-breadcrumb">
      <strong>
        <NuxtLink to="/cart">カート</NuxtLink>は、
        <span v-if="productCount > 0">{{ productCount }}商品が入っています。</span>
        <span v-else>空です。</span>
      </strong>
      <nav>
        <ol class="breadcrumb">
          <li><NuxtLink to="/">ホーム</NuxtLink></li>
          <li>{{ product?.category_name ?? 'カテゴリ' }}</li>
          <li>{{ product?.name ?? '商品詳細' }}</li>
        </ol>
      </nav>
    </div>

    <div class="shop-product" v-if="product">
      <section class="section">
        <div class="shop-section">
          <div class="preview">
            <img class="preview_img" :src="`/images/shopimages/${product.image}`" :alt="product.name" />
          </div>

          <div class="left">
            <div class="img_wrap">
              <img class="zoom_img" :src="`/images/shopimages/${product.image}`" :alt="product.name" />
              <div class="lens"></div>
            </div>
          </div>

          <div class="image2-5">
            <div v-if="product.image2"><img :src="`/images/shopimages/${product.image2}`" alt="" /></div>
            <div v-if="product.image3"><img :src="`/images/shopimages/${product.image3}`" alt="" /></div>
            <div v-if="product.image4"><img :src="`/images/shopimages/${product.image4}`" alt="" /></div>
            <div v-if="product.image5"><img :src="`/images/shopimages/${product.image5}`" alt="" /></div>
          </div>
        </div>
      </section>

      <section class="explanation">
        <div id="div-name-product">
          <h2>{{ product.name }}</h2>
        </div>
        <div id="div-price-product">
          <p>価格: {{ product.price.toLocaleString() }}円</p>
        </div>
        <div id="div-summary-product">
          <p>この商品について<br />{{ product.description }}</p>
        </div>
      </section>

      <form class="cart" @submit.prevent="addToCart">
        <h3>￥{{ product.price.toLocaleString() }}</h3>
        <input type="hidden" name="name" :value="product.name" />
        <select class="option" name="num">
          <option v-for="n in 10" :key="n" :value="n">数量: {{ n }}</option>
        </select>
        <button type="submit" class="add-to-cart">カートに入れる</button>
        <button type="submit" class="add-pay" @click="goToPay">今すぐ買う</button>
      </form>
    </div>

    <div class="shop-product" v-else>
      <div class="not-found">
        <h2>商品が見つかりません。</h2>
        <p>正しい商品ページにアクセスしてください。</p>
      </div>
    </div>

    <div class="shopbox">
      <h2>あなたへおすすめ</h2>
      <div class="product-list" id="shop-list">
        <div v-if="recommendedProducts.length === 0">おすすめ商品はありません。</div>
        <div v-for="recommended in recommendedProducts" :key="recommended.id" id="clickarea" class="product">
          <NuxtLink :to="{ path: '/shop', query: { id: recommended.id } }" class="target-url">
            <img :src="`/images/shopimages/${recommended.image}`" :alt="recommended.name" />
          </NuxtLink>
          <h2 id="name-product">
            <NuxtLink :to="{ path: '/shop', query: { id: recommended.id } }" class="target-url">
              {{ recommended.name }}
            </NuxtLink>
          </h2>
          <p id="summary-product">説明<br />{{ recommended.summary }}</p>
          <p id="price-product">価格: {{ recommended.price.toLocaleString() }}円</p>
        </div>
      </div>
    </div>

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
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from '#imports'

interface Product {
  id: number
  name: string
  category_id: number
  category_name: string
  price: number
  image: string
  image2?: string
  image3?: string
  image4?: string
  image5?: string
  summary?: string
  description?: string
}

const route = useRoute()
const productId = computed<number>(() => {
  const raw = route.query.id
  if (Array.isArray(raw)) {
    return Number(raw[0] ?? 0)
  }
  return Number(raw ?? 0)
})

const { data: productsData } = await useFetch<Product[]>('/api/products')
const products = computed(() => productsData.value ?? [])
const product = computed(() => products.value.find((item) => item.id === productId.value))

const recommendedProducts = computed(() => {
  return products.value.filter((item) => item.category_id === 100 && item.id !== productId.value)
})

const cartCount = ref(0)
const productCount = ref(0)

const addToCart = (event: Event) => {
  const form = event.target as HTMLFormElement
  const formData = new FormData(form)
  const name = String(formData.get('name') ?? '')
  const num = Number(formData.get('num') ?? 1)

  const storedCart = window.localStorage.getItem('amason-cart')
  const currentCart = storedCart ? JSON.parse(storedCart) : []
  const existing = currentCart.find((item: { name: string }) => item.name === name)

  if (existing) {
    existing.num += num
  } else {
    currentCart.push({ name, num })
  }

  window.localStorage.setItem('amason-cart', JSON.stringify(currentCart))
  productCount.value = currentCart.length
  cartCount.value = currentCart.length
  // 今すぐ買うを押した場合アラートを表示しないようにする
  alert('カートに追加しました')
  
}

onMounted(() => {
  const storedCart = window.localStorage.getItem('amason-cart')
  const currentCart = storedCart ? JSON.parse(storedCart) : []
  productCount.value = currentCart.length
  cartCount.value = currentCart.length
  const timer = window.setInterval(() => {
    const current = window.scrollY
    if (current < 0) return
  }, 1000)
  onUnmounted(() => window.clearInterval(timer))
})

const onClick = () => {
  alert('この機能は未実装です')
}

const goToPay = () => {
  navigateTo('/pay')
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
/* 必要に応じて既存 CSS を assets/css/style.css に統合してください */
</style>
