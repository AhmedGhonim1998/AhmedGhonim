import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { ProjectsArchivePage } from './pages/projects-archive/projects-archive';
import { ProjectDetailPage } from './pages/project-detail/project-detail';
import { SkillsPage } from './pages/skills/skills';
import { AboutPage } from './pages/about/about';
import { ExperiencePage } from './pages/experience/experience';
import { ContactPage } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'projects', component: ProjectsArchivePage },
  { path: 'projects/:id', component: ProjectDetailPage },
  { path: 'skills', component: SkillsPage },
  { path: 'about', component: AboutPage },
  { path: 'experience', component: ExperiencePage },
  { path: 'contact', component: ContactPage },
  { path: '**', redirectTo: '' },
];
