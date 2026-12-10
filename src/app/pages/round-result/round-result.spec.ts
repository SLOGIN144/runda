import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RoundResult } from './round-result';

describe('RoundResult', () => {
  let component: RoundResult;
  let fixture: ComponentFixture<RoundResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoundResult],
      // komponente z routerLink rabijo usmerjevalnik
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoundResult);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
