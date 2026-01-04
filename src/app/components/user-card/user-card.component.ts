import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-user-card',
  imports: [CommonModule],
  templateUrl: './user-card.component.html',
})
export class UserCardComponent {
  @Input() name!: string;
  @Output() handleRemove = new EventEmitter<void>();
}
