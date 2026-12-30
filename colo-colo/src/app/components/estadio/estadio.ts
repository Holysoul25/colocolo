import { Component, ElementRef, NgZone, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';

@Component({
  selector: 'app-estadio',
  template: `
    <h2 class="sec-title display" id="estadio">El <em>Monumental</em></h2>
    <div class="stad" #box><div class="hint">Arrastra para girar</div></div>`,
  styleUrl: './estadio.css'   // pasa aquí el CSS de .stad, .hint, canvas
})
export class Estadio implements AfterViewInit, OnDestroy {
  @ViewChild('box') box!: ElementRef<HTMLDivElement>;
  private raf = 0;
  private renderer!: THREE.WebGLRenderer;
  private ctx?: gsap.Context;
  constructor(private zone: NgZone) {}

  ngAfterViewInit() {
    const box = this.box.nativeElement;
    const sc = new THREE.Scene(); sc.background = new THREE.Color(0x070707);
    const cam = new THREE.PerspectiveCamera(45, 1, .1, 400);
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    box.appendChild(this.renderer.domElement);
    // En three moderno las luces son más fuertes: ajusta estas intensidades a ojo
    sc.add(new THREE.AmbientLight(0xffffff, 1.2));
    const dl = new THREE.DirectionalLight(0xffffff, 1.4); dl.position.set(40, 80, 30); sc.add(dl);

    new GLTFLoader().load('Estadio_Monumental_2.glb', gltf => {
      const m = gltf.scene, b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3());
      const s = 70 / Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      m.scale.setScalar(s); m.position.set(-c.x * s, -b.min.y * s, -c.z * s); sc.add(m);
    });

    let ang = .6, rad = 85, drag = false, lastX = 0, vis = true;
    const size = () => { const w = box.clientWidth, h = box.clientHeight; this.renderer.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 70 : 45; cam.updateProjectionMatrix(); };
    size(); addEventListener('resize', size);
    const cv = this.renderer.domElement;
    cv.addEventListener('pointerdown', e => { drag = true; lastX = e.clientX; });
    addEventListener('pointerup', () => drag = false);
    addEventListener('pointermove', e => { if (drag) { ang -= (e.clientX - lastX) * .008; lastX = e.clientX; } });
    new IntersectionObserver(en => vis = en[0].isIntersecting).observe(box);

    this.ctx = gsap.context(() => {
      gsap.fromTo(box, {}, { scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true,
        onUpdate: s => rad = 85 - s.progress * 30 } });
    });

    // El loop corre fuera de Angular para no disparar detección de cambios 60 veces por segundo
    this.zone.runOutsideAngular(() => {
      const loop = () => {
        this.raf = requestAnimationFrame(loop); if (!vis) return;
        if (!drag) ang += .003;
        cam.position.set(Math.sin(ang) * rad, 40 + (85 - rad) * .4, Math.cos(ang) * rad);
        cam.lookAt(0, 6, 0); this.renderer.render(sc, cam);
      };
      loop();
    });
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.raf);
    this.ctx?.revert();
    this.renderer.dispose();
  }
}