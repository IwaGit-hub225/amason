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

      <form class="pay-form" @submit.prevent="submitOrder">
        <div><h3>1　受取場所</h3></div>

        <div class="form01">
          <div class="form-group">
            <label for="name">お名前 *</label>
            <input id="name" v-model="form.name" type="text" name="name" required />
          </div>
          <div class="form-group">
            <label for="email">Email *</label>
            <input id="email" v-model="form.email" type="email" name="email" required />
          </div>
          <div class="form-group">
            <label for="tel">電話番号 *</label>
            <input id="tel" v-model="form.tel" type="tel" name="tel" pattern="[0-9]{10,}" required />
          </div>

          <p class="form-title">お届け先 *</p>
          <div class="form-group">
            <label for="postcode">郵便番号</label>
            <input id="postcode" v-model="form.postcode" type="text" name="postcode" required />
          </div>
          <div class="form-group">
            <label for="address">住所</label>
            <input id="address" v-model="form.address" type="text" name="address" required />
          </div>
        </div>

        <div class="pay-form">
          <h3>2　お支払い方法</h3>
          <label>
            <input v-model="form.pay" type="radio" name="pay" value="コンビニ" checked />
            コンビニ
          </label>
          <label>
            <input v-model="form.pay" type="radio" name="pay" value="クレジットカード" />
            クレジットカード
          </label>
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

        <button type="submit" class="btn btn-blue">注文を確認する</button>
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

const { data: productsData } = await useFetch<Product[]>('/api/products')
const products = computed(() => productsData.value ?? [])
const cartItems = ref<CartItem[]>([])

const form = ref({
  name: '',
  email: '',
  tel: '',
  postcode: '',
  address: '',
  pay: 'コンビニ',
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

const submitOrder = () => {
  if (cartItems.value.length === 0) {
    alert('カートに商品がありません')
    return
  }

  if (!form.value.name || !form.value.email || !form.value.tel || !form.value.postcode || !form.value.address) {
    alert('すべての項目を入力してください')
    return
  }

  const orderData = {
    name: form.value.name,
    email: form.value.email,
    tel: form.value.tel,
    postcode: form.value.postcode,
    address: form.value.address,
    pay: form.value.pay,
  }

  console.log('注文確認画面へ:', orderData)
  window.localStorage.setItem('amason-order', JSON.stringify(orderData))
  navigateTo('/pay_conf')
}


const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  loadCart()
})
</script>
