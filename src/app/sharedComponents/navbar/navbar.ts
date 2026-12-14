import { Component, ElementRef, HostListener, OnInit, inject, input, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  readonly activePage = input<'home' | 'projects' | 'skills' | 'about' | 'experience' | 'contact'>('home');
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly mobileMenuOpen = signal(false);
  readonly isLightTheme = signal(false);

  ngOnInit(): void {
    this.restoreTheme();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.mobileMenuOpen()) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!this.elementRef.nativeElement.contains(target)) {
      this.closeMobileMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMobileMenu();
  }

  toggleTheme(): void {
    const nextIsLight = !this.isLightTheme();
    this.applyTheme(nextIsLight);
    try {
      localStorage.setItem('aa-portfolio-theme', nextIsLight ? 'light' : 'dark');
    } catch {
      // Ignore storage errors.
    }
  }

  private restoreTheme(): void {
    try {
      const savedTheme = localStorage.getItem('aa-portfolio-theme');
      if (savedTheme === 'light') {
        this.applyTheme(true);
      }
    } catch {
      // Ignore storage errors.
    }
  }

  private applyTheme(isLight: boolean): void {
    this.isLightTheme.set(isLight);
    this.document.documentElement.classList.toggle('theme-light', isLight);
  }
}
