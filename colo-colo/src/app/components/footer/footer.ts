import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  constructor() {
    animar((root) => {
gsap.from('footer .display', {y:60, opacity:0, duration:1.2, scrollTrigger:{trigger:'footer', start:'top 80%'}});

    });
  }
}
