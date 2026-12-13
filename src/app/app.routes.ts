import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { ProjectsArchivePage } from './pages/projects-archive/projects-archive';
import { ProjectDetailPage } from './pages/project-detail/project-detail';
import { SkillsPage } from './pages/skills/skills';
import { AboutPage } from './pages/about/about';
import { ExperiencePage } from './pages/experience/experience';
import { ContactPage } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: HomePage, data: { title: 'Home' } },
  { path: 'projects', component: ProjectsArchivePage, data: { title: 'Projects' } },
  { path: 'projects/:id', component: ProjectDetailPage, data: { title: 'Case Study' } },
  { path: 'skills', component: SkillsPage, data: { title: 'Skills' } },
  { path: 'about', component: AboutPage, data: { title: 'About' } },
  { path: 'experience', component: ExperiencePage, data: { title: 'Experience' } },
  { path: 'contact', component: ContactPage, data: { title: 'Contact' } },
  { path: '**', redirectTo: '' },
];
