declare const $: any

$(function (): void {
  $(".main-slider").slick({
    autoplay: true,
    arrows: false,
    fade: true,
    asNavFor: ".thumbnail-slider",
  })
  $(".thumbnail-slider").slick({
    slidesToShow: 3,
    asNavFor: ".main-slider",
    infinite: false,
    focusOnSelect: true,
    arrows: false,
  })
})