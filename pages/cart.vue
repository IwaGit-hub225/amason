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
            <NuxtLink to="/cart" id="nav-a">
              カート<span v-if="cartItems.length > 0">({{ cartItems.length }})</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <div class="container">
      <h1>カート内</h1>
      <strong>
        <NuxtLink to="/cart">カート</NuxtLink>
        <span v-if="cartItems.length > 0">に、{{ cartItems.length }}つの商品が入っています。</span>
        <span v-else>は、空です。</span>
      </strong>

      <div class="content">
        <div v-for="item in cartItems" :key="item.name" class="row">
          <div class="col">
            <div v-if="getProduct(item.name)">
              <img
                :src="`/images/shopimages/${getProduct(item.name)?.image ?? ''}`"
                class="cart-img"
                style="width: 120px; height: auto;"
                :alt="item.name"
              />
            </div>
          </div>
          <div class="col">
            <h3>{{ item.name }}</h3>
            <h4>{{ getProduct(item.name)?.price?.toLocaleString() }}円</h4>
            <h4>数量：{{ item.num }}</h4>
          </div>
          <div class="col" style="display: inline-flex; align-items: center;">
            <button type="button" class="delete" @click="removeItem(item.name)">削除する</button>
          </div>
        </div>

        <div v-if="total > 0" class="total">合計金額： {{ total.toLocaleString() }}円</div>

        <div>
          <button type="button" class="btn btn-blue" :disabled="cartItems.length === 0" @click="goToPay">レジに進む</button>
          <button type="button" class="btn btn-gray" @click="goToShop">お買い物を続ける</button>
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
import { computed, onMounted, ref } from 'vue'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

interface CartItem {
  name: string
  num: number
}

const { data: productsData } = await useFetch<Product[]>('/api/products')
const products = computed(() => productsData.value ?? [])
const cartItems = ref<CartItem[]>([])

const total = computed(() => {
  return cartItems.value.reduce((sum, item) => {
    const product = products.value.find((p) => p.name === item.name)
    return sum + (product?.price ?? 0) * item.num
  }, 0)
})

const getProduct = (name: string) => {
  return products.value.find((product) => product.name === name)
}

const loadCart = () => {
  const storedCart = window.localStorage.getItem('amason-cart')
  if (!storedCart) {
    cartItems.value = []
    return
  }

  try {
    const parsed = JSON.parse(storedCart) as CartItem[]
    cartItems.value = Array.isArray(parsed) ? parsed : []
  } catch {
    cartItems.value = []
  }
}

const saveCart = () => {
  window.localStorage.setItem('amason-cart', JSON.stringify(cartItems.value))
}

const removeItem = (name: string) => {
  cartItems.value = cartItems.value.filter((item) => item.name !== name)
  saveCart()
}

const onClick = () => {
  alert('この機能は未実装です')
}

const goToPay = () => {
  if (cartItems.value.length === 0) {
    return
  }

  navigateTo('/pay')
}

const goToShop = () => {
  navigateTo('/')
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  loadCart()
})
</script>
