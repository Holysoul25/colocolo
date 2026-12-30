import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-idolos',
  templateUrl: './idolos.html',
})
export class Idolos {
  constructor() {
    animar((root) => {
const track = root.querySelector<HTMLElement>('.hz-track')!;
gsap.to(track, {x:() => -(track.scrollWidth - window.innerWidth), ease:'none', scrollTrigger:{trigger:'#hz', start:'top top', end:() => '+=' + (track.scrollWidth - window.innerWidth), pin:true, scrub:1, invalidateOnRefresh:true}});

    });
  }
}
