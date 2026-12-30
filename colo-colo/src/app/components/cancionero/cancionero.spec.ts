import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cancionero } from './cancionero';

describe('Cancionero', () => {
  let component: Cancionero;
  let fixture: ComponentFixture<Cancionero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cancionero],
    }).compileComponents();

    fixture = TestBed.createComponent(Cancionero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
