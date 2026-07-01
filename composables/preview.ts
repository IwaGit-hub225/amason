const previewDOM = document.querySelector<HTMLElement>('.preview')
const previewImgDOM = previewDOM?.querySelector<HTMLImageElement>('.preview_img')
const lensDOM = document.querySelector<HTMLElement>('.lens')
const imgWrapDOMs = document.querySelectorAll<HTMLElement>('.img_wrap')
const LensSize = lensDOM?.clientWidth ?? 0
const previewScale = LensSize ? (previewDOM?.clientWidth ?? 0) / LensSize : 1

if (previewDOM && previewImgDOM && lensDOM) {
  imgWrapDOMs.forEach((imgWrapDOM) => {
    const lens = imgWrapDOM.querySelector<HTMLElement>('.lens')
    const zoomImgDOM = imgWrapDOM.querySelector<HTMLImageElement>('.zoom_img')

    if (!lens || !zoomImgDOM) {
      return
    }

    imgWrapDOM.addEventListener('mouseenter', () => {
      previewDOM.classList.add('active')
      previewImgDOM.setAttribute('src', zoomImgDOM.src)
      previewImgDOM.style.width = `${zoomImgDOM.offsetWidth * previewScale}px`
    })

    imgWrapDOM.addEventListener('mouseleave', () => {
      previewDOM.classList.remove('active')
    })

    let xmax = 0
    let ymax = 0

    zoomImgDOM.addEventListener('load', () => {
      xmax = zoomImgDOM.offsetWidth - LensSize
      ymax = zoomImgDOM.offsetHeight - LensSize

      imgWrapDOM.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = imgWrapDOM.getBoundingClientRect()
        const mouseX = e.pageX
        const mouseY = e.pageY
        const positionX = rect.left + window.pageXOffset
        const positionY = rect.top + window.pageYOffset
        const offsetX = mouseX - positionX
        const offsetY = mouseY - positionY
        let left = offsetX - LensSize / 2
        let top = offsetY - LensSize / 2

        if (left > xmax) {
          left = xmax
        }
        if (top > ymax) {
          top = ymax
        }
        if (left < 0) {
          left = 0
        }
        if (top < 0) {
          top = 0
        }

        lens.style.top = `${top}px`
        lens.style.left = `${left}px`
        previewImgDOM.style.marginLeft = `${-(left * previewScale)}px`
        previewImgDOM.style.marginTop = `${-(top * previewScale)}px`
      })
    })
  })
}
