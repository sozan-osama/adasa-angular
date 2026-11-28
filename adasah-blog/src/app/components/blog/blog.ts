import { Component } from '@angular/core';
import { BLOG_DATA } from '../../posts.data';
import { Card } from '../card/card';


@Component({
  selector: 'app-blog',
  imports: [Card],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
 allPosts =BLOG_DATA.posts;
 pageSize = 6; 
  currentPage = 1;
  totalPages = Math.ceil(this.allPosts.length / this.pageSize);
  isGridView = true;

  // give me currentpages
  get paginatedPosts() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.allPosts.slice(startIndex, startIndex + this.pageSize);
  }

  // change page when i click 3ala 1 | 2 |  3...
  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  // grid or lists
  setViewMode(grid: boolean) {
    this.isGridView = grid;
  }

}
