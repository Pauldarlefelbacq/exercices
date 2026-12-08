import * as THREE from 'three'

import gsap from 'gsap'

import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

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
    this.addSphere()
    // this.addControls()

    this.resize()
    this.render()

    window.addEventListener('resize', () => this.resize())

  }

  setupTween() {
    gsap.to(this.cube.rotation, {
      x: 0.5,
      y: 0.25,
      scrollTrigger: {
        trigger: '.cube',
        start: 'center center',
        end: 'bottom 90%',
        pin: true,
        scrub: true,
        markers: true
      }
    })
    
  }

  addCamera() {
    this.camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 100)
    this.camera.position.z = 3
  }

  addLights() {
    this.light = new THREE.DirectionalLight(0xffffff, 1)
    this.light.position.set(0, 10, 0)
    this.light.target.position.set(5, 5, 0)
    this.scene.add(this.light)
    this.scene.add(this.light.target)
  }

  addCube() {
    const geometry = new THREE.BoxGeometry(1, 1, 1, 1);
    const material = new THREE.MeshStandardMaterial( { color: 0xF54927 } );
    this.cube = new THREE.Mesh( geometry, material );
    this.scene.add( this.cube );

    this.setupTween()
  }

  addSphere(){
    const geometry = new THREE.SphereGeometry(15, 32, 16);
    const material = new THREE.MeshBasicMaterial( { color: 0xF54927 } );
    const sphere = new THREE.Mesh( geometry, material );
    this.scene.add( sphere )

    this.setupTween()
  }

  addControls() {
    this.controls = new OrbitControls( this.camera, this.renderer.domElement );
    this.controls.update();
  }

  resize() {
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  render() {
    // this.controls.update()
    this.renderer.render(this.scene, this.camera)
    requestAnimationFrame(() => this.render())
  }
}