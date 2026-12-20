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
const booking = document.querySelector('#booking')
const dateInput = booking.elements.namedItem('date')
const parisDate = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' })
dateInput.min = parisDate.format(new Date())
booking.addEventListener('submit', event => {
  event.preventDefault()
  const fields = new FormData(booking)
  const date = fields.get('date').split('-').reverse().join('/')
  const lines = [
    'Bonjour Fouad,',
    '',
    'Je souhaiterais échanger avec toi.',
    'Créneau proposé : ' + date + ' à ' + fields.get('time') + ' (heure de Paris)',
    'Sujet : ' + fields.get('topic'),
    '',
    fields.get('name'),
    fields.get('email'),
  ]
  const recipient = document.querySelector('.email').getAttribute('href')
  window.location.href = recipient + '?subject=' + encodeURIComponent('Demande de rendez-vous') + '&body=' + encodeURIComponent(lines.join('\n'))
  booking.querySelector('.booking-status').textContent = 'Envoie le brouillon dans ta messagerie pour transmettre ta demande.'
})
