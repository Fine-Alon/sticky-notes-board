import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColorsPaletteComponent } from './colors-palette-component';

describe('ColorsPaletteComponent', () => {
  let component: ColorsPaletteComponent;
  let fixture: ComponentFixture<ColorsPaletteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorsPaletteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ColorsPaletteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
