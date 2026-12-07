import Lenis from 'lenis'
import gsap from 'gsap'

const lenis = new Lenis({
  autoRaf: true,
  duration: 1.2,
  wheelMultiplier: 1.4,
})

// Exercice 2 Tween
const box = document.querySelector('.box')
box.addEventListener('click', () => {
  gsap.to('.box', {
    x: "30vw",
    scale: 1.1,
    backgroundColor: '#EAEAEA',
    borderRadius: '50%',
    duration: 1,
    ease: 'power2.inOut',
    // stagger: 0.1,
  })
})
