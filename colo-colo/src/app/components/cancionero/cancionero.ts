import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-cancionero',
  templateUrl: './cancionero.html',
})
export class Cancionero {
  constructor() {
    animar((root) => {
gsap.from('.song', {y:60, opacity:0, duration:.9, stagger:.12, ease:'power3.out', scrollTrigger:{trigger:'.songs', start:'top 85%'}});
root.querySelectorAll<HTMLElement>('.song').forEach(s => {
  const bars = s.querySelectorAll('.eq i');
  const anim = gsap.to(bars, {scaleY:() => .25 + Math.random() * .75, duration:.28, repeat:-1, yoyo:true, stagger:{each:.05, repeat:-1, yoyo:true}, ease:'sine.inOut', paused:true});
  s.addEventListener('mouseenter', () => anim.play());
  s.addEventListener('mouseleave', () => { if (!s.classList.contains('on')) { anim.pause(); gsap.to(bars, {scaleY:.15, duration:.3}); } });
  s.addEventListener('click', () => {
    const on = s.classList.toggle('on');
    on ? anim.play() : (anim.pause(), gsap.to(bars, {scaleY:.15, duration:.3}));
  });
});
// Marquesina
gsap.to('#marq', {xPercent:-50, ease:'none', duration:22, repeat:-1});
// Contadores
root.querySelectorAll<HTMLElement>('.count').forEach(el => {
  const o = {v:0};
  gsap.to(o, {v:+el.dataset['n']!, duration:2.2, ease:'power2.out', scrollTrigger:{trigger:el, start:'top 90%', once:true}, onUpdate:() => el.textContent = String(Math.round(o.v))});
});

    });
  }
}
