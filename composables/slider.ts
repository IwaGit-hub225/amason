declare const $: any

$(document).ready(function (): void {
  $(".button.left-button").click(function (): void {
    const leftPos = $('.product-list').scrollLeft()
    $('.product-list').animate({ scrollLeft: leftPos - 200 }, 800)
  })

  $(".button.right").click(function (): void {
    const leftPos = $('.product-list').scrollLeft()
    $('.product-list').animate({ scrollLeft: leftPos + 200 }, 800)
  })
})