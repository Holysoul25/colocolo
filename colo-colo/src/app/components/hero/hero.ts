import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
})
export class Hero {
  letras = 'Colo-Colo'.split('');
  constructor() {
    animar((root) => {
gsap.from('#title span', {yPercent:120, opacity:0, rotate:6, stagger:.06, duration:1.1, ease:'power4.out', delay:.2});
gsap.from('.sub', {opacity:0, y:20, duration:1, delay:1.2});

// Parallax del hero
root.querySelectorAll<HTMLElement>('#hero [data-speed]').forEach(el => {
  gsap.to(el, {yPercent: -parseFloat(el.dataset['speed']!) * 60, ease:'none',
    scrollTrigger:{trigger:'#hero', start:'top top', end:'bottom top', scrub:true}});
});
gsap.to('#title', {scale:1.25, opacity:0, ease:'none',
  scrollTrigger:{trigger:'#hero', start:'top top', end:'bottom 30%', scrub:true}});

    });
  }
}
