import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-supercasico',
  templateUrl: './supercasico.html',
})
export class Supercasico {
  constructor() {
    animar((root) => {
gsap.from('.derby h2', {scale:.6, opacity:0, duration:1.2, ease:'power4.out', scrollTrigger:{trigger:'.derby', start:'top 70%'}});
gsap.from('.derby p', {y:40, opacity:0, duration:1, delay:.2, scrollTrigger:{trigger:'.derby', start:'top 65%'}});

    });
  }
}
