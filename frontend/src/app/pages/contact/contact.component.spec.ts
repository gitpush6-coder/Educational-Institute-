import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from '../../app.config';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [...appConfig.providers, provideRouter([])],
    }).compileComponents();
  });

  it('should validate enquiry form and generate WhatsApp link on valid submit', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onSubmit();
    fixture.detectChanges();
    expect(component.preparedWhatsappUrl()).toBeNull();

    component.enquiryForm.patchValue({
      studentName: 'Sneha Kulkarni',
      phone: '9876543210',
      interest: 'DCA Combo (Any 2 Courses + Free Typing)',
    });
    component.onSubmit();
    fixture.detectChanges();

    const waUrl = component.preparedWhatsappUrl();
    expect(waUrl).toContain('https://wa.me/918690328080?text=');
    expect(decodeURIComponent(waUrl ?? '')).toContain('Sneha Kulkarni');
  });
});
