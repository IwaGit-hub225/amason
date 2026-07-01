const clickarea = document.getElementById('clickarea')
const targetUrlElement = document.getElementById('target-url') as HTMLAnchorElement | null

if (clickarea && targetUrlElement) {
  clickarea.addEventListener('click', () => {
    const targetUrl = targetUrlElement.getAttribute('href')
    if (targetUrl) {
      window.location.href = targetUrl
    }
  })
}