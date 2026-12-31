import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from '../../app.config';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent],
      providers: [...appConfig.providers, provideRouter([])],
    }).compileComponents();
  });

  it('should render all 6 About sections, 5 learning categories across 16 courses, Google rating, and interactive FAQ accordion', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Welcome to YASH COMPUTERS');
    expect(el.querySelectorAll('.learn-card').length).toBe(5);
    expect(el.querySelectorAll('.learn-card__list li').length).toBe(16);
    expect(el.querySelectorAll('.approach-card').length).toBe(4);
    expect(el.querySelectorAll('.why-about-card').length).toBe(5);

    const ratingText = el.querySelector('.rating-card__score')?.textContent;
    expect(ratingText).toContain('4.7');
    expect(ratingText).toContain('45');

    const reviewLink = el.querySelector('.rating-card__action a') as HTMLAnchorElement;
    expect(reviewLink.getAttribute('href')).toBe('https://g.co/kgs/iXfgbcZ');

    const faqTriggers = Array.from(el.querySelectorAll('.faq-trigger')) as HTMLButtonElement[];
    expect(faqTriggers.length).toBe(5);
    expect(faqTriggers.every((btn) => btn.getAttribute('aria-expanded') === 'false')).toBe(true);

    faqTriggers[0].click();
    fixture.detectChanges();
    expect(faqTriggers[0].getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelector('#faq-panel-0')?.textContent).toContain('16 computer courses');

    faqTriggers[0].click();
    fixture.detectChanges();
    expect(faqTriggers[0].getAttribute('aria-expanded')).toBe('false');
  });
});
