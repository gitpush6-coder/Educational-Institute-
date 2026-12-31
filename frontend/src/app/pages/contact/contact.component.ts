import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideDynamicIcon } from '@lucide/angular';
import { CourseService } from '../../core/services/course.service';
import { SeoService } from '../../core/services/seo.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { INSTITUTE_INFO } from '../../data/courses.data';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, LucideDynamicIcon, RevealOnScrollDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly courseService = inject(CourseService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly seo = inject(SeoService);

  readonly institute = INSTITUTE_INFO;
  readonly courses = this.courseService.courses;
  readonly generalWhatsappUrl = this.whatsapp.buildGeneralEnquiryUrl();

  readonly submitted = signal(false);
  readonly preparedWhatsappUrl = signal<string | null>(null);

  readonly enquiryForm = this.fb.nonNullable.group({
    studentName: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    email: ['', [Validators.email]],
    interest: ['DCA Combo (Any 2 Courses + Free Typing)', [Validators.required]],
    message: ['', [Validators.maxLength(400)]],
  });

  ngOnInit(): void {
    this.seo.updatePageMeta(
      'Contact Us | Yash Computers, Dattawadi, Pune',
      'Contact Yash Computers at Mhasoba Chowk, Dattawadi, Pune. Call 8690328080 or 7888280807, view Google Maps, or send an admission enquiry on WhatsApp.'
    );
  }

  hasError(controlName: keyof typeof this.enquiryForm.controls): boolean {
    const control = this.enquiryForm.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      return;
    }

    const value = this.enquiryForm.getRawValue();
    const url = this.whatsapp.buildContactFormEnquiryUrl({
      studentName: value.studentName,
      phone: value.phone,
      email: value.email,
      interest: value.interest,
      message: value.message,
    });
    this.preparedWhatsappUrl.set(url);
  }

  resetForm(): void {
    this.submitted.set(false);
    this.preparedWhatsappUrl.set(null);
    this.enquiryForm.reset({
      studentName: '',
      phone: '',
      email: '',
      interest: 'DCA Combo (Any 2 Courses + Free Typing)',
      message: '',
    });
  }
}
