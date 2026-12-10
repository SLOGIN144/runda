import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RoomCodeInput } from './room-code-input';

describe('RoomCodeInput', () => {
  let component: RoomCodeInput;
  let fixture: ComponentFixture<RoomCodeInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomCodeInput],
      // komponente z routerLink rabijo usmerjevalnik
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomCodeInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
