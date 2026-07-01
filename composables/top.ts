declare const $: any

$("#top").click(function (): void {
  $("html, body").animate({ scrollTop: 0 }, "slow")
})