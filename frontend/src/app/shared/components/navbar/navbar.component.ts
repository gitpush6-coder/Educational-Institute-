import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { INSTITUTE_INFO } from '../../../data/courses.data';
import { ThemeService } from '../../../core/services/theme.service';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideDynamicIcon],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly whatsapp = inject(WhatsappService);
  readonly themeService = inject(ThemeService);

  readonly institute = INSTITUTE_INFO;
  readonly mobileMenuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly whatsappUrl = this.whatsapp.buildGeneralEnquiryUrl();

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
