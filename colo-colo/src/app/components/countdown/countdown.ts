import { Component, signal, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-countdown',
  template: `
    <section class="cd" id="cd">
      <h3>Próximo partido</h3>
      <p>{{ next.m }} · {{ next.c }}</p>
      @if (left().done) { <b class="display">¡Es hora de alentar!</b> }
      @else {
        <div class="cd-grid">
          <div><b>{{ left().d }}</b><span>Días</span></div>
          <div><b>{{ left().h }}</b><span>Horas</span></div>
          <div><b>{{ left().m }}</b><span>Min</span></div>
          <div><b>{{ left().s }}</b><span>Seg</span></div>
        </div>
      }
    </section>`
})
export class Countdown implements OnInit, OnDestroy {
  next = { t: '2026-12-10T18:00:00-03:00', m: 'Colo-Colo vs O’Higgins', c: 'Copa Chile · semifinal de vuelta (la ida terminó 5-2)' };
  left = signal({ d: '00', h: '00', m: '00', s: '00', done: false });
  private iv?: any;
  private pad = (n: number) => String(n).padStart(2, '0');

  ngOnInit() {
    const tick = () => {
      const s = Math.floor((new Date(this.next.t).getTime() - Date.now()) / 1000);
      if (s <= 0) { this.left.set({ d:'00', h:'00', m:'00', s:'00', done: true }); clearInterval(this.iv); return; }
      this.left.set({ d: this.pad(Math.floor(s/86400)), h: this.pad(Math.floor(s%86400/3600)),
                      m: this.pad(Math.floor(s%3600/60)), s: this.pad(s%60), done: false });
    };
    this.iv = setInterval(tick, 1000); tick();
  }
  ngOnDestroy() { clearInterval(this.iv); }
}