import { Component } from '@angular/core';
import { BLOG_DATA } from '../../posts.data';
import { Card } from '../card/card';
import { Item } from '../item/item';
import { RouterLink, Routes } from '@angular/router';
import { Blog } from '../blog/blog';
@Component({
  selector: 'app-home',
  imports: [Card, Item, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})



export class Home {
  featuredPosts =BLOG_DATA.posts
.filter(post => post.featured)
    .slice(0, 3); 
    latestPosts = BLOG_DATA.posts.slice(0, 3); 

  feaPosts =BLOG_DATA.posts
.filter(post => post.featured)
    .slice(0, 3); 
    Posts = BLOG_DATA.posts.slice(4, 7); 
// for card
    stats = [
  { icon: 'fas fa-newspaper', number: '50+', label: 'مقالة' },
  { icon: 'fas fa-users', number: '10 ألف+', label: 'قارئ' },
  { icon: 'fas fa-folder', number: '4', label: 'تصنيفات' },
  { icon: 'fas fa-pen-nib', number: '6', label: 'كاتب' }
];

// categories l kol item 
categories = BLOG_DATA.categories;

  getCategoryIcon(name: string): string {
    switch (name) {
      case 'إضاءة': return 'fas fa-sliders-h';
      case 'بورتريه': return 'fas fa-user';
      case 'مناظر طبيعية': return 'fas fa-mountain';
      case 'تقنيات': return 'fas fa-cogs';
      case 'معدات': return 'fas fa-camera-retro';
      default: return 'fas fa-folder';
    }
  }

}
