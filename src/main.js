import Lenis from 'lenis'
<<<<<<< Updated upstream
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import lottie from 'lottie-web'

import Sketch from './scripts/sketch.js'
import circle from './assets/lottie/circle.json'
=======
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Flip } from 'gsap/Flip'
gsap.registerPlugin(ScrollTrigger, Flip)
>>>>>>> Stashed changes

const lenis = new Lenis({
  autoRaf: true,
  duration: 1.2,
  wheelMultiplier: 1.4,
})

const box = document.querySelector('.box')
let tl = gsap.timeline();

box.addEventListener('click', ()=>{
  tl.to(".box", {
    // scrollTrigger: {
    //   trigger: ".box",
    //   start: "top top",
    //   end: "+=500",
    //   scrub: 1,
    //   pin: true,
    // },
    x: 250,
    borderRadius: 250,
    backgroundColor: "#999999",
    duration: 1,
    ease: 'bounce',
    stagger: 0.1,
  })
  .to(".box", {
    scale: 0.5,
    borderRadius: 0,
    backgroundColor: "#F54927",
    ease: "power2.in",
    stagger: 0.2
  }, "+=0.5" )
  .to(".box", {
    scale: 1,
    rotate: 3600,
    x: 0,
    backgroundColor: "#000000",
    duration: 1,
    stagger: 0.1,
  }, "+=0.25")
  
})

gsap.fromTo('.cover__image',
  {
    clipPath: "inset(35% 35% 35% 35%)"
  },
  {
    clipPath: "inset(0% 0% 0% 0%)",
    scrollTrigger: {
      trigger: ".cover__image",
      start: "top top",
      end: "bottom 0%",
      pin: true,
      scrub: true,
      // markers: true
    }
  },
)

const cards = document.querySelectorAll('.card')
// const state = Flip.getState(cards);


const state = Flip.getState(cards);
swap(cards)
Flip.from(state, {
  duration: 1,
  ease: 'power2.inOut',
  scrollTrigger: {
    trigger: '.cards',
    start: 'top top',
    end: 'bottom 0%',
    pin: true,
    scrub: true,
  }
})

function swap([a, b]) {
  // a.parentNode.children[0] === a ? a.parentNode.appendChild(a) : a.parentNode.appendChild(b);
  a.style.order = a.style.order === '1' ? 0 : 1;
}