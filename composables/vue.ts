declare const Vue: any

new Vue({
  el: '#app',
  data: {
    showSearchForm: false,
  },
  mounted(): void {
    this.showSearchForm = true
  },
})