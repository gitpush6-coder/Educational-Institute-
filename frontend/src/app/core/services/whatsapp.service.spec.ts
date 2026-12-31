import { TestBed } from '@angular/core/testing';
import { COMBO_PLANS, COURSES_DATA } from '../../data/courses.data';
import { WhatsappService } from './whatsapp.service';

describe('WhatsappService', () => {
  let service: WhatsappService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WhatsappService);
  });

  it('should generate a WhatsApp URL targeting 918690328080 for an individual course', () => {
    const course = COURSES_DATA[0];
    const url = service.buildCourseEnquiryUrl(course, 'Aarav');
    expect(url.startsWith('https://wa.me/918690328080?text=')).toBe(true);
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('Aarav');
    expect(decoded).toContain(course.name);
  });

  it('should include combo name, selected courses, and free typing offers in combo URL', () => {
    const dca = COMBO_PLANS[0];
    const selected = [COURSES_DATA[0], COURSES_DATA[2]];
    const url = service.buildComboEnquiryUrl(dca, selected, 'Priya');
    const decoded = decodeURIComponent(url.split('?text=')[1]);

    expect(url.startsWith('https://wa.me/918690328080?text=')).toBe(true);
    expect(decoded).toContain('Priya');
    expect(decoded).toContain('DCA');
    expect(decoded).toContain('MS-Office');
    expect(decoded).toContain('Tally Prime with GST');
    expect(decoded).toContain('English Typing – FREE');
    expect(decoded).toContain('Marathi Typing – FREE');
  });

  it('should build contact form enquiry URL with student details', () => {
    const url = service.buildContactFormEnquiryUrl({
      studentName: 'Rohan',
      phone: '9876543210',
      interest: 'ADCA Combo',
      message: 'Morning batch preferred',
    });
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('Rohan');
    expect(decoded).toContain('9876543210');
    expect(decoded).toContain('ADCA Combo');
    expect(decoded).toContain('Morning batch preferred');
  });
});
