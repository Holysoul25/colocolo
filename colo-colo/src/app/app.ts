import { Component } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Nav } from './components/nav/nav';
import { Hero } from './components/hero/hero';
import { Zoom } from './components/zoom/zoom';
import { Historia } from './components/historia/historia';
import { Cancionero } from './components/cancionero/cancionero';
import { Idolos } from './components/idolos/idolos';
import { Camisetas } from './components/camisetas/camisetas';
import { Estrellas } from './components/estrellas/estrellas';
import { Estadio } from './components/estadio/estadio';
import { Countdown } from './components/countdown/countdown';
import { Footer } from './components/footer/footer';
import { Supercasico } from './components/supercasico/supercasico';
gsap.registerPlugin(ScrollTrigger);


@Component({
  selector: 'app-root',
  imports: [ Nav, Hero, Zoom, Historia, Cancionero, Idolos, Camisetas, Estrellas, Estadio, Countdown, Footer, Supercasico],
  template: `
    <app-nav /><app-hero /><app-zoom /><app-historia />
    <app-cancionero /><app-idolos /><app-camisetas />
    <app-estrellas /><app-estadio /><app-countdown />
    <app-supercasico /><app-footer />`
})
export class App{}