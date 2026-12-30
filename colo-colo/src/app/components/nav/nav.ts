import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.html',
})
export class Nav {
  constructor() {
    animar((root) => {

    });
  }
}
