import { Component, Input, OnInit } from '@angular/core';
import { RulesService } from '../../services/rules.service';

interface RuleContent {
  id: string;
  title: string;
  details: string[];
  examples: string[];
}

@Component({
  selector: 'app-rule-carousel',
  templateUrl: './rule-carousel.component.html',
  styleUrls: ['./rule-carousel.component.css']
})
export class RuleCarouselComponent implements OnInit {
  @Input() ruleId: string | null = null;

  currentRuleIndex: number = 0;
  rules: RuleContent[] = [];

  constructor(private rulesService: RulesService) {}

  ngOnInit(): void {
    if (this.ruleId) {
      this.rulesService.getRules(this.ruleId).subscribe(
        (data: RuleContent[]) => {
          this.rules = data;
          this.currentRuleIndex = 0;
        },
        (error) => {
          console.error('Error cargando reglas:', error);
          this.rules = [];
        }
      );
    }
  }

  get currentRule(): RuleContent | null {
    if (this.rules && this.rules.length > 0) {
      return this.rules[this.currentRuleIndex];
    }
    return null;
  }

  previousRule(): void {
    if (this.currentRuleIndex > 0) {
      this.currentRuleIndex--;
    }
  }

  nextRule(): void {
    if (this.rules && this.currentRuleIndex < this.rules.length - 1) {
      this.currentRuleIndex++;
    }
  }

  get ruleProgress(): number {
    return this.rules.length > 0 ? ((this.currentRuleIndex + 1) / this.rules.length) * 100 : 0;
  }
}
