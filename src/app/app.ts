import { Component, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { filter } from 'rxjs';
import { LanguageService } from './i18n/language.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly i18n = inject(LanguageService);

  private readonly pageTitle = signal('Home');

  constructor() {
    this.pageTitle.set(this.resolvePageTitle());

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.pageTitle.set(this.resolvePageTitle());
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

    effect(() => {
      const page = this.pageTitle();
      const isHome = page === 'Home';
      const siteName = this.i18n.t('Ahmed Ashraf');
      const role = this.i18n.t('Full Stack Software Engineer');

      this.title.setTitle(isHome ? `${siteName} — ${role}` : `${this.i18n.t(page)} — ${siteName}`);
    });
  }

  private resolvePageTitle(): string {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const title = route.data['title'];
    return typeof title === 'string' && title.length > 0 ? title : 'Home';
  }
}
