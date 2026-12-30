import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-zoom',
  templateUrl: './zoom.html',
})
export class Zoom {
  constructor() {
    animar((root) => {
const tl = gsap.timeline({scrollTrigger:{trigger:'#zoom', start:'top top', end:'+=2600', scrub:1, pin:true}});
tl.to('.mask h2', {scale:70, ease:'power2.in', duration:1})
  .to('.mask', {opacity:0, duration:.25}, .8)
  .to('.under h2', {opacity:1, scale:1.1, duration:.4}, .75);
gsap.set('.under h2', {scale:.8});

    });
  }
}
