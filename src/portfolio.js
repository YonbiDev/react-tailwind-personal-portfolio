import { mountProjects } from './showcase.js'

mountProjects(document.querySelector('#projets'))
const menu = document.querySelector('.toggle')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? 'Fermer' : 'Menu'
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
const video = document.querySelector('video')
const motion = document.querySelector('.motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
async function play() {
  if (!video.src) video.src = '/gallery/reel.mp4'
  video.muted = true
  try { await video.play() } catch { motion.textContent = 'Lire la vidéo' }
}
motion.hidden = false
video.onplay = () => { motion.textContent = 'Ⅱ  Pause' }
video.onpause = () => { motion.textContent = '▷  Lire la vidéo' }
video.onerror = () => { motion.hidden = true }
motion.onclick = () => video.paused ? play() : video.pause()
if (!reduced.matches && !navigator.connection?.saveData) play()
reduced.onchange = () => { if (reduced.matches) video.pause() }

const copy = document.querySelector('#copy')
copy.onclick = async () => {
  const email = document.querySelector('.email').getAttribute('href').slice(7)
  try {
    await navigator.clipboard.writeText(email)
    copy.textContent = 'Adresse copiée'
  } catch {
    window.prompt('Copier cette adresse', email)
  }
}
if (location.hash === '#scan') document.querySelector('.cases details').open = true
