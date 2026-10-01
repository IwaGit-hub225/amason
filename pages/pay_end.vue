<template>
  <div id="wrapper">
    <header>
      <h1 class="logo">
        <NuxtLink to="/">
          <img src="/images/amason-logo.png" alt="ロゴ">
        </NuxtLink>
      </h1>
      <nav id="header-nav">
        <ul>
          <li>ログイン</li>
          <li>カテゴリー</li>
          <li>
            <NuxtLink to="/cart">カート</NuxtLink>
            <span v-if="cartCount > 0">({{ cartCount }})</span>
          </li>
        </ul>
      </nav>
    </header>
    
    <h1 id="end-message">ご購入ありがとうございました。</h1>
    
    <div class="top-turn1">
      <button type="submit" class="top-turn">
        <NuxtLink id="top-turn" to="/">お買い物を続ける</NuxtLink>
      </button>
    </div>

    <footer>
      <h2>Amason</h2>
      <p>Copyright 2023 S.Iwami All rights</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

const router = useRouter()

// POST データから顧客情報を取得
const name = router.currentRoute.value.params.name || ''
const email = router.currentRoute.value.params.email || ''
const tel = router.currentRoute.value.params.tel || ''
const postcode = router.currentRoute.value.params.postcode || ''
const address = router.currentRoute.value.params.address || ''
const selectedPayment = router.currentRoute.value.params.pay || ''

// カート内のアイテム数
const cartCount = ref(0)

onMounted(() => {
  // セッションのカートを空にする
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('cart')
  }
  // カート数を更新
  cartCount.value = 0
})
</script>

<style scoped>
/* ここにpages/pay_end.phpのスタイルを記載 */
</style>
