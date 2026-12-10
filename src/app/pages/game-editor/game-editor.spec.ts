import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { GameEditor } from './game-editor';

describe('GameEditor', () => {
  let component: GameEditor;
  let fixture: ComponentFixture<GameEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameEditor],
      // komponente z routerLink rabijo usmerjevalnik
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
