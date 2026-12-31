import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from '../../app.config';
import { CoursesComponent } from './courses.component';

describe('CoursesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesComponent],
      providers: [...appConfig.providers, provideRouter([])],
    }).compileComponents();
  });

  it('should show top 7 courses initially, expand to all 16 on Explore More click, and support search/filter', () => {
    const fixture = TestBed.createComponent(CoursesComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.courses-hero__title')?.textContent).toContain('What Would You Like to Learn?');
    expect(el.querySelectorAll('app-course-card').length).toBe(7);

    const expandBtn = el.querySelector('.courses-expand-btn') as HTMLButtonElement;
    expect(expandBtn.textContent).toContain('Explore More Courses');
    expandBtn.click();
    fixture.detectChanges();
    expect(el.querySelectorAll('app-course-card').length).toBe(16);

    const searchInput = el.querySelector('#course-search') as HTMLInputElement;
    searchInput.value = 'Tally';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(el.querySelectorAll('app-course-card').length).toBe(1);

    const resetBtn = el.querySelector('.catalog-reset-link') as HTMLButtonElement;
    resetBtn.click();
    fixture.detectChanges();
    expect(el.querySelectorAll('app-course-card').length).toBe(16);
  });
});
