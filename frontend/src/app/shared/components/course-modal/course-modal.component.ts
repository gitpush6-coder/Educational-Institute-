import { Component, HostListener, computed, effect, inject } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { CourseService } from '../../../core/services/course.service';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-course-modal',
  standalone: true,
  imports: [LucideDynamicIcon],
  templateUrl: './course-modal.component.html',
  styleUrl: './course-modal.component.scss',
})
export class CourseModalComponent {
  readonly courseService = inject(CourseService);
  private readonly whatsapp = inject(WhatsappService);

  readonly course = this.courseService.modalCourse;

  readonly enquiryUrl = computed(() => {
    const current = this.course();
    return current ? this.whatsapp.buildCourseEnquiryUrl(current) : '#';
  });

  constructor() {
    effect(() => {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = this.course() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.course()) {
      this.close();
    }
  }

  close(): void {
    this.courseService.closeCourseModal();
  }
}
