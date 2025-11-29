import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface RuleContent {
  id: string;
  title: string;
  details: string[];
  examples: string[];
}

@Injectable({
  providedIn: 'root'
})
export class RulesService {
  private rulesData: { [key: string]: RuleContent[] } | null = null;

  constructor(private http: HttpClient) {}

  loadRules(): Observable<{ [key: string]: RuleContent[] }> {
    return this.http.get<{ [key: string]: RuleContent[] }>('/assets/rules.json');
  }

  getRules(ruleId: string): Observable<RuleContent[]> {
    return new Observable(observer => {
      this.loadRules().subscribe(
        data => {
          if (data[ruleId]) {
            observer.next(data[ruleId]);
          } else {
            observer.next([]);
          }
          observer.complete();
        },
        error => observer.error(error)
      );
    });
  }
}
