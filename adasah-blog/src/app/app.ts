import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './components/nav/nav';
import { Home } from './components/home/home';
import { AboutUs } from './components/about-us/about-us';
import { Blog } from './components/blog/blog';
import { Footer } from './components/footer/footer';


@Component({
  selector: 'app-root',
  imports: [AboutUs, Home , Blog , RouterOutlet, Nav , Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('adasah-blog');
}
