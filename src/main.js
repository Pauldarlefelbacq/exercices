import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import lottie from 'lottie-web'

import Sketch from './scripts/sketch.js'
import circle from './assets/lottie/circle.json'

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

// Exercice 3 Timeline

const buttonTimeline = document.querySelector('.timeline__button')
const timeline = gsap.timeline()
buttonTimeline.addEventListener('click', () => {

  timeline.to('.timeline__box', {
    x: "30vw",
    scale: 1.1,
    backgroundColor: '#EAEAEA',
    borderRadius: '50%',
    duration: 1,
    ease: 'power2.inOut',
  }, 0)
  timeline.to('.timeline__box', {
    scale: 0.5,
    backgroundColor: 'red',
    borderRadius: '0%',
    duration: 1,
    ease: 'power2.inOut',
  }, 1)

})


// Exercice 4 Scroll Trigger

const cover = document.querySelector('.cover')

const tl = gsap.timeline()

tl.fromTo(cover, {
  clipPath: 'inset(20% 30% 20% 30%)',
}, {
  clipPath: 'inset(0% 0% 0% 0%)',
  duration: 1,
  ease: 'power2.inOut',
}, 0)

tl.fromTo(cover.querySelector('img'), {
  scale: 1.1,
}, {
  scale: 1,
  duration: 1,
  ease: 'power2.inOut',
}, 0)

ScrollTrigger.create({
  trigger: cover,
  // start: 'top bottom',
  end: 'bottom top',
  start: 'top top',
  pin: true,
  scrub: true,
  // markers: true,
  animation: tl,
})

// Exercice 6 ThreeJS Cube
new Sketch()
