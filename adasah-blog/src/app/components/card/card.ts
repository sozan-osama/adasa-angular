import { Component, Input } from '@angular/core';
import { Post } from '../models/post';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

 @Input() post!:Post;
 
}
