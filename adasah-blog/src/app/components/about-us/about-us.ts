import { Component } from '@angular/core';
import { BLOG_DATA } from '../../posts.data';
import { Item } from '../item/item';

@Component({
  selector: 'app-about-us',
  imports: [Item],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {

  authors = BLOG_DATA.posts.map(post => post.author).filter((author, index, self) => 
    index === self.findIndex(a => a.name === author.name));
  stats = [
  { icon: 'fas fa-folder-open', number: '15+', label: 'تصنيف' },
  { icon: 'fas fa-pen-nib', number: '50+', label: 'كاتب خبير' },
  { icon: 'fas fa-newspaper', number: '500+', label: 'مقالة منشورة' },
  { icon: 'fas fa-users', number: '2 مليون+', label: 'قارئ شهرياً' }
];
values = [
  { icon: 'fas fa-sync-alt', title: 'دائماً محدث', desc: 'أحدث الاتجاهات وأفضل الممارسات', active: true },
  { icon: 'fas fa-hands-helping', title: 'المجتمع', desc: 'تعلم مع آلاف المصورين', active: false },
  { icon: 'fas fa-bolt', title: 'تركيز عملي', desc: 'أمثلة واقعية يمكنك تطبيقها اليوم', active: false },
  { icon: 'fas fa-bullseye', title: 'الجودة أولاً', desc: 'محتوى مدروس ومكتوب بخبرة', active: false }
];
}
