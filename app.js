const banner = document.getElementById('banner')
const bannerDismiss = document.getElementById('bannerDismiss')
const menuToggle = document.getElementById('menuToggle')
const sidebar = document.getElementById('sidebar')
const fileInput = document.getElementById('fileInput')
const fileList = document.getElementById('fileList')
const chips = document.getElementById('chips')
const promptEl = document.getElementById('prompt')
const generateBtn = document.getElementById('generate')
const afterBox = document.getElementById('afterBox')
const afterImg = document.getElementById('afterImg')
const urlBtn = document.getElementById('urlBtn')
const urlGroup = document.getElementById('urlGroup')
const browseLink = document.getElementById('browseLink')
const tilesRatio = document.getElementById('tilesRatio')
const ratioValue = document.getElementById('ratioValue')
const countSeg = document.getElementById('countSeg')
const countValue = document.getElementById('countValue')
const moreDetails = document.getElementById('moreDetails')
const moreSummary = document.getElementById('moreSummary')
function initCompare(container){
  const divider = container.querySelector('.compare__divider')
  if(!divider) return
  let dragging = false
  const setSplit = (px) => {
    const rect = container.getBoundingClientRect()
    const min = rect.left + 60
    const max = rect.right - 60
    const clamped = Math.max(min, Math.min(max, px))
    const percent = ((clamped - rect.left) / rect.width) * 100
    container.style.setProperty('--pos', `${percent}%`)
  }
  const onDown = (e) => {
    dragging = true
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    setSplit(clientX)
    e.preventDefault()
  }
  const onMove = (e) => {
    if (!dragging) return
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    setSplit(clientX)
  }
  const onUp = () => { dragging = false }
  divider.addEventListener('mousedown', onDown)
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onUp)
  divider.addEventListener('touchstart', onDown, { passive: false })
  window.addEventListener('touchmove', onMove, { passive: false })
  window.addEventListener('touchend', onUp)
  container.style.setProperty('--pos', '50%')
}

if (bannerDismiss) {
  bannerDismiss.addEventListener('click', () => {
    banner.style.display = 'none'
  })
}

if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    if (window.innerWidth <= 1024) {
      const visible = sidebar.style.display !== 'none' && sidebar.style.display !== ''
      sidebar.style.display = visible ? 'none' : 'block'
    }
  })
}

if (fileInput) {
  fileInput.addEventListener('change', () => {
    fileList.innerHTML = ''
    const files = Array.from(fileInput.files || [])
    files.forEach(f => {
      const pill = document.createElement('span')
      pill.className = 'file-pill'
      pill.textContent = `${f.name} · ${(f.size/1024/1024).toFixed(2)}MB`
      fileList.appendChild(pill)
    })
  })
}

if (browseLink && fileInput) {
  browseLink.addEventListener('click', e => { e.preventDefault(); fileInput.click() })
}

if (urlBtn && urlGroup) {
  urlBtn.addEventListener('click', () => {
    const shown = urlGroup.style.display !== 'none'
    urlGroup.style.display = shown ? 'none' : 'block'
  })
}

if (chips) {
  chips.addEventListener('click', e => {
    if (e.target.classList.contains('chip')) {
      const text = e.target.textContent.trim()
      const v = promptEl.value
      promptEl.value = v ? `${v} | ${text}` : text
      promptEl.focus()
    }
  })
}

if (tilesRatio && ratioValue) {
  tilesRatio.addEventListener('click', e => {
    const t = e.target.closest('.tile')
    if (!t) return
    tilesRatio.querySelectorAll('.tile').forEach(el => el.classList.remove('tile--active'))
    t.classList.add('tile--active')
    ratioValue.value = t.dataset.value
  })
}

if (countSeg && countValue) {
  countSeg.addEventListener('click', e => {
    const seg = e.target.closest('.seg')
    if (!seg) return
    countSeg.querySelectorAll('.seg').forEach(el => el.classList.remove('active'))
    seg.classList.add('active')
    countValue.value = seg.dataset.value
  })
}

if (moreDetails && moreSummary) {
  const updateText = () => {
    moreSummary.textContent = moreDetails.open ? 'Fewer Options' : 'More Options'
  }
  moreDetails.addEventListener('toggle', updateText)
  updateText()
}

if (generateBtn) {
  generateBtn.addEventListener('click', () => {
    generateBtn.disabled = true
    generateBtn.textContent = 'Generating…'
    afterBox.classList.add('loading')
    setTimeout(() => {
      afterImg.src = 'https://s.magicaitool.com/flux-ai/flux-kontext/showcase/after-1.webp'
      afterBox.classList.remove('loading')
      generateBtn.disabled = false
      generateBtn.textContent = 'Generate'
    }, 1500)
  })
}

document.querySelectorAll('.compare').forEach(initCompare)
