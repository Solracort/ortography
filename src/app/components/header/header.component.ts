import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Output() homeClicked = new EventEmitter<void>();

  goHome(): void {
    this.homeClicked.emit();
  }
}
