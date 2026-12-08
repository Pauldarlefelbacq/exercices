import * as THREE from 'three'

import gsap from 'gsap'

import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default class Sketch {
  constructor() {
    this.canvas = document.querySelector('canvas')

    this.start()
  }

  start() {
    this.setup()
  }

  setup() {
    this.scene = new THREE.Scene()

    this.addCamera()

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true })

    this.addLights()
    this.addCube()

    this.resize()
    this.render()

    window.addEventListener('resize', () => this.resize())

    this.addControls()
  }

  setupTween() {

  }

  addCamera() {
    this.camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 100)
    this.camera.position.z = 3
  }

  addLights() {
    this.light = new THREE.AmbientLight(0xffffff, 2)
    this.scene.add(this.light)
  }

  addCube() {
    // À compléter

    this.setupTween()
  }

  addControls() {
    // À compléter
  }

  resize() {
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  render() {
    this.renderer.render(this.scene, this.camera)
    requestAnimationFrame(() => this.render())
  }
}
