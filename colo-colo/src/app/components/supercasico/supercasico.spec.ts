import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Supercasico } from './supercasico';

describe('Supercasico', () => {
  let component: Supercasico;
  let fixture: ComponentFixture<Supercasico>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supercasico],
    }).compileComponents();

    fixture = TestBed.createComponent(Supercasico);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
