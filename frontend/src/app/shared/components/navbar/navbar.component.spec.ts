import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from '../../../app.config';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  beforeEach(async () => {
    localStorage.removeItem('yc-theme');
    document.documentElement.removeAttribute('data-theme');
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [...appConfig.providers, provideRouter([])],
    }).compileComponents();
  });

  it('should toggle dark and light theme via navbar switch', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const switchBtn = fixture.nativeElement.querySelector('.theme-switch') as HTMLButtonElement;

    expect(switchBtn).toBeTruthy();
    expect(switchBtn.getAttribute('aria-checked')).toBe('false');
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();

    switchBtn.click();
    fixture.detectChanges();
    expect(switchBtn.getAttribute('aria-checked')).toBe('true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    switchBtn.click();
    fixture.detectChanges();
    expect(switchBtn.getAttribute('aria-checked')).toBe('false');
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
  });
});
