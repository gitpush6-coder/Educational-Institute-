import { Injectable } from '@angular/core';
import { ComboPlan, Course, EnquiryFormPayload } from '../models/course.model';
import { INSTITUTE_INFO } from '../../data/courses.data';

@Injectable({
  providedIn: 'root',
})
export class WhatsappService {
  private readonly baseUrl = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}`;

  buildUrl(message: string): string {
    return `${this.baseUrl}?text=${encodeURIComponent(message.trim())}`;
  }

  buildGeneralEnquiryUrl(): string {
    const message = [
      'Hello Yash Computers,',
      'I would like to enquire about computer courses and admission details at your Dattawadi, Pune institute.',
      'Please share upcoming batch information.',
    ].join('\n');
    return this.buildUrl(message);
  }

  buildCourseEnquiryUrl(course: Course, studentName?: string): string {
    const lines = ['Hello Yash Computers,'];
    if (studentName?.trim()) {
      lines.push(`Student Name: ${studentName.trim()}`);
    }
    lines.push(
      `Course Enquiry: ${course.name} (${course.category})`,
      'Please share admission and batch details for this course.'
    );
    return this.buildUrl(lines.join('\n'));
  }

  buildComboEnquiryUrl(
    combo: ComboPlan,
    selectedCourses: readonly Course[],
    studentName?: string
  ): string {
    const courseNames = selectedCourses.map((c, idx) => `${idx + 1}. ${c.name}`).join('\n');
    const lines = ['Hello Yash Computers,'];

    if (studentName?.trim()) {
      lines.push(`Student Name: ${studentName.trim()}`);
    }

    lines.push(
      `Admission Enquiry Request: ${combo.code} (${combo.subtitle})`,
      `Selected Courses (${selectedCourses.length}/${combo.requiredCourses}):`,
      courseNames,
      '',
      'Included Free Offer:',
      '- English Typing – FREE',
      '- Marathi Typing – FREE',
      '',
      'Please guide me with the admission process and batch timings.'
    );

    return this.buildUrl(lines.join('\n'));
  }

  buildContactFormEnquiryUrl(payload: EnquiryFormPayload): string {
    const lines = [
      'Hello Yash Computers,',
      'New Admission Enquiry from Website:',
      `Student Name: ${payload.studentName.trim()}`,
      `Phone Number: ${payload.phone.trim()}`,
    ];

    if (payload.email?.trim()) {
      lines.push(`Email: ${payload.email.trim()}`);
    }

    lines.push(`Interested In: ${payload.interest}`);

    if (payload.message?.trim()) {
      lines.push(`Message: ${payload.message.trim()}`);
    }

    lines.push('Please contact me with admission details.');
    return this.buildUrl(lines.join('\n'));
  }

  openWhatsApp(url: string): void {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}
