import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';
import { signal } from '@angular/core';
import { TITULOS, NOTAS, FORMACIONES } from './titulos.data';

@Component({
  selector: 'app-estrellas',
  templateUrl: './estrellas.html',
})
export class Estrellas {
  titulos = TITULOS;
  notas = NOTAS;
  sel = signal(TITULOS.length - 1);
  get anio() { return TITULOS[this.sel()][0]; }
  get formacion() { return FORMACIONES[this.anio]; }
  constructor() {
    animar((root) => {
gsap.from('.chip', {opacity:0, scale:.8, duration:.5, stagger:.02, scrollTrigger:{trigger:'.chips', start:'top 85%'}});
    });
  }
}
