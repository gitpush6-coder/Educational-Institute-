import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Yash Computers | Build Your Skills. Shape Your Future.',
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./pages/courses/courses.component').then((m) => m.CoursesComponent),
    title: 'Courses | Yash Computers, Dattawadi, Pune',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About Us | Yash Computers, Dattawadi, Pune',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact Us | Yash Computers, Dattawadi, Pune',
  },
  {
    path: 'about-contact',
    redirectTo: 'about',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
