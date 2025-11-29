import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RuleCarouselComponent } from './rule-carousel.component';

describe('RuleCarouselComponent', () => {
  let component: RuleCarouselComponent;
  let fixture: ComponentFixture<RuleCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RuleCarouselComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RuleCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load rules when ruleId is set', () => {
    component.ruleId = 'accent';
    component.ngOnInit();
    expect(component.rules.length).toBeGreaterThan(0);
  });

  it('should navigate to next rule', () => {
    component.ruleId = 'accent';
    component.ngOnInit();
    const initialIndex = component.currentRuleIndex;
    component.nextRule();
    expect(component.currentRuleIndex).toBe(initialIndex + 1);
  });

  it('should navigate to previous rule', () => {
    component.ruleId = 'accent';
    component.ngOnInit();
    component.currentRuleIndex = 1;
    component.previousRule();
    expect(component.currentRuleIndex).toBe(0);
  });
});
