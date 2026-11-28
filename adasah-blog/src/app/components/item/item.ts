import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item.html',
  styleUrl: './item.css'
})
export class Item {
  @Input() icon: string = '';
  @Input() number: string = '';
  @Input() label: string = '';
}
