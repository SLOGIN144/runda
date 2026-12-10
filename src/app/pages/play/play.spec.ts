import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Play } from './play';

describe('Play', () => {
  let component: Play;
  let fixture: ComponentFixture<Play>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Play],
      // komponente z routerLink rabijo usmerjevalnik
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Play);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
