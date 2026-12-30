import { Component } from '@angular/core';
import gsap from 'gsap';
import { animar } from '../../animar';

@Component({
  selector: 'app-camisetas',
  templateUrl: './camisetas.html',
})
export class Camisetas {
  kits = [
  {n:'Fundación', y:'1925', b:'#f5f5f5', t:'#0a0a0a', x:'', d:'La camiseta blanca de origen.'},
  {n:'Campeón de América', y:'1991', b:'#f5f5f5', t:'#0a0a0a', x:'1991', d:'La del equipo de la Libertadores.'},
  {n:'Visita', y:'Negra', b:'#111', t:'#f5f5f5', x:'', d:'El negro para jugar lejos del Monumental.'},
  {n:'Estrella 35', y:'2026', b:'#f5f5f5', t:'#e4002b', x:'★35', d:'Para celebrar el título 35.'}
];
  constructor() {
    animar((root) => {
gsap.from('.kits .kit', {y:80, opacity:0, rotateY:-40, duration:1.1, stagger:.2, scrollTrigger:{trigger:'.kits', start:'top 85%'}});
gsap.from('#fk .kit', {y:70, opacity:0, duration:1, stagger:.15, scrollTrigger:{trigger:'#fk', start:'top 85%'}});
root.querySelectorAll<SVGElement>('.kit svg').forEach(s => {
  s.addEventListener('mouseenter', () => gsap.to(s, {rotateY:18, rotateZ:-4, scale:1.06, duration:.4}));
  s.addEventListener('mouseleave', () => gsap.to(s, {rotateY:0, rotateZ:0, scale:1, duration:.4}));
});

    });
  }
}
