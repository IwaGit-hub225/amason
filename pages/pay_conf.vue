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

    <div v-if="cartItems.length === 0" class="empty-cart">
      <h3>カートに商品がありません。</h3>
      <NuxtLink to="/" class="btn btn-blue">お買い物を続ける</NuxtLink>
    </div>

    <div v-else>
      <div>
        <h3>ご購入者情報</h3>
      </div>

      <form class="pay-form" @submit.prevent="submitConfirm">
        <div><h3>1　受取場所</h3></div>

        <div class="form-group">
          <p class="form-title">お名前：</p>
          <p>{{ form.name }}</p>
          <input type="hidden" name="name" :value="form.name" />
        </div>
        <div class="form-group">
          <p class="form-title">Email：</p>
          <p>{{ form.email }}</p>
          <input type="hidden" name="email" :value="form.email" />
        </div>
        <div class="form-group">
          <p class="form-title">電話番号：</p>
          <p>{{ form.tel }}</p>
          <input type="hidden" name="tel" :value="form.tel" />
        </div>
        <p class="form-title1">お届け先</p>
        <div class="form-group">
          <p class="form-title">郵便番号：</p>
          <p>{{ form.postcode }}</p>
          <input type="hidden" name="postcode" :value="form.postcode" />
        </div>
        <div class="form-group">
          <p class="form-title">住所：</p>
          <p>{{ form.address }}</p>
          <input type="hidden" name="address" :value="form.address" />
        </div>

        <div class="pay-form">
          <h3>2　お支払い方法</h3>
          <p>{{ form.pay }}</p>
          <input type="hidden" name="pay" :value="form.pay" />
        </div>

        <div class="pay-form">
          <div><h3>3　商品を確認</h3></div>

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
            <div class="col1" style="display: inline-flex; align-items: center;"></div>
          </div>

          <div v-if="total > 0" class="total">合計金額： {{ total.toLocaleString() }}円</div>
        </div>

        <button type="submit" class="btn btn-blue">注文を確定</button>
        <button type="button" class="btn btn-gray" @click="goBackToEdit">修正する</button>
      </form>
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

interface OrderForm {
  name: string
  email: string
  tel: string
  postcode: string
  address: string
  pay: string
}

const { data: productsData } = await useFetch<Product[]>('/api/products')
const products = computed(() => productsData.value ?? [])
const cartItems = ref<CartItem[]>([])

const form = ref<OrderForm>({
  name: '',
  email: '',
  tel: '',
  postcode: '',
  address: '',
  pay: '',
})

const total = computed(() => {
  return cartItems.value.reduce((sum, item) => {
    const product = products.value.find((p) => p.name === item.name)
    return sum + (product?.price ?? 0) * item.num
  }, 0)
})

const getProduct = (name: string) => {
  return products.value.find((product) => product.name === name)
}

const loadOrderData = () => {
  const storedOrder = window.localStorage.getItem('amason-order')
  if (storedOrder) {
    try {
      const parsed = JSON.parse(storedOrder) as OrderForm
      form.value = parsed
    } catch {
      console.error('Failed to parse order data')
    }
  }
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

const onClick = () => {
  alert('この機能は未実装です')
}

const submitConfirm = () => {
  if (cartItems.value.length === 0) {
    alert('カートに商品がありません')
    return
  }

  const orderSummary = {
    ...form.value,
    items: cartItems.value,
    total: total.value,
  }

  console.log('注文確定:', orderSummary)
  window.localStorage.setItem('amason-cart', JSON.stringify([]))
  window.localStorage.setItem('amason-order', JSON.stringify({}))
  cartItems.value = []
  alert('ご注文ありがとうございました。')
  navigateTo('/pay_end')
}

const goBackToEdit = () => {
  navigateTo('/pay')
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  loadCart()
  loadOrderData()

  if (cartItems.value.length === 0 || !form.value.name) {
    navigateTo('/pay')
  }
})
</script>
