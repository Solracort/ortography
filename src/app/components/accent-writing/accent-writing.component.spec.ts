import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccentWritingComponent } from './accent-writing.component';

describe('AccentWritingComponent', () => {
  let component: AccentWritingComponent;
  let fixture: ComponentFixture<AccentWritingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccentWritingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccentWritingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load accent words', () => {
    component.loadAllWords();
    expect(component.words.length).toBeGreaterThan(0);
  });

  it('should check correct answer', () => {
    component.sessionWords = [{ correct: 'café', wrong: 'cafe' }];
    component.currentWordIndex = 0;
    component.userAnswer = 'café';
    component.checkAnswer();
    expect(component.isCorrect).toBe(true);
  });

  it('should check incorrect answer', () => {
    component.sessionWords = [{ correct: 'café', wrong: 'cafe' }];
    component.currentWordIndex = 0;
    component.userAnswer = 'cafe';
    component.checkAnswer();
    expect(component.isCorrect).toBe(false);
  });
});
