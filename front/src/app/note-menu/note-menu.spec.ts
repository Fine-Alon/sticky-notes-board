import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteMenu } from './note-menu';

describe('NoteMenu', () => {
  let component: NoteMenu;
  let fixture: ComponentFixture<NoteMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteMenu],
    }).compileComponents();

    fixture = TestBed.createComponent(NoteMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
