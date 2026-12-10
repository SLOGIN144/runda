import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DrinkScoreboard } from './drink-scoreboard';

describe('DrinkScoreboard', () => {
  let component: DrinkScoreboard;
  let fixture: ComponentFixture<DrinkScoreboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrinkScoreboard],
      // komponente z routerLink rabijo usmerjevalnik
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DrinkScoreboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
