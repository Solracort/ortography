import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RulesComponent } from './rules.component';

describe('RulesComponent', () => {
  let component: RulesComponent;
  let fixture: ComponentFixture<RulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RulesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 8 rules', () => {
    expect(component.rules.length).toBe(8);
  });

  it('should select a rule when selectRule is called', () => {
    component.selectRule('accent');
    expect(component.selectedRule).toBe('accent');
  });

  it('should go back when goBack is called', () => {
    component.selectRule('accent');
    component.goBack();
    expect(component.selectedRule).toBeNull();
  });
});
