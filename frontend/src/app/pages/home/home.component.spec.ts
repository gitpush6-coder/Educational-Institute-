import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from '../../app.config';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [...appConfig.providers, provideRouter([])],
    }).compileComponents();
  });

  it('should render the hero animations, exact 7 featured courses, and Explore All Courses CTA', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Build Your Skills.');
    expect(el.querySelector('h1')?.textContent).toContain('Shape Your Future.');
    expect(el.querySelector('.hero-laptop')).toBeTruthy();
    expect(el.querySelectorAll('.hero-scene__orbit').length).toBe(3);
    expect(el.querySelectorAll('.hero-scene__orb').length).toBe(4);
    expect(el.querySelectorAll('.hero-particle').length).toBe(8);
    expect(el.querySelectorAll('.hero-skill-pill').length).toBe(6);
    expect(el.querySelectorAll('.hero-tech-badge').length).toBe(6);

    const featuredTitles = Array.from(
      el.querySelectorAll('.featured-courses-grid .course-card__title')
    ).map((node) => node.textContent?.trim());

    expect(featuredTitles).toEqual([
      'MS-Office',
      'Advanced Excel',
      'Tally Prime with GST',
      'Photoshop',
      'CorelDRAW',
      'AutoCAD',
      'HTML with CSS',
    ]);

    const exploreAllLink = el.querySelector('.featured-courses-cta a') as HTMLAnchorElement | null;
    expect(exploreAllLink?.textContent).toContain('Explore All Courses');
    expect(exploreAllLink?.getAttribute('href')).toBe('/courses');
  });
});
