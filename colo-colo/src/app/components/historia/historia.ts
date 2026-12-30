import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-historia',
  templateUrl: './historia.html',
})
export class Historia {
  constructor() {
    animar((root) => {
// Tarjetas
gsap.utils.toArray<HTMLElement>('.card').forEach(c => {
  gsap.from(c, {y:80, opacity:0, duration:1, ease:'power3.out',
    scrollTrigger:{trigger:c, start:'top 85%'}});
});
// Línea de tiempo
gsap.to('.tl-fill', {scaleY:1, ease:'none', scrollTrigger:{trigger:'.tl', start:'top 60%', end:'bottom 70%', scrub:true}});
gsap.utils.toArray<HTMLElement>('.tl-item').forEach((it, i) => {
  gsap.from(it, {x: i % 2 ? 60 : -60, opacity:0, duration:1, ease:'power3.out', scrollTrigger:{trigger:it, start:'top 85%'}});
});
gsap.from('.sec-title', {y:70, opacity:0, duration:1.1, ease:'power4.out', stagger:.1, scrollTrigger:{trigger:'#historia', start:'top 85%'}});

    });
  }
}
