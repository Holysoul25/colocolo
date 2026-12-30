import { afterNextRender, DestroyRef, ElementRef, inject } from '@angular/core';
import gsap from 'gsap';

/** Ejecuta las animaciones cuando el HTML ya existe y las limpia al destruir el componente. */
export function animar(fn: (root: HTMLElement) => void) {
  const root: HTMLElement = inject(ElementRef).nativeElement;
  const destroy = inject(DestroyRef);
  afterNextRender(() => {
    const ctx = gsap.context(() => fn(root), root);
    destroy.onDestroy(() => ctx.revert());
  });
}
