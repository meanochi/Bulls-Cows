import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGuess } from './add-guess';

describe('AddGuess', () => {
  let component: AddGuess;
  let fixture: ComponentFixture<AddGuess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGuess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddGuess);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
