import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { Course } from '../../../core/models/course.model';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [LucideDynamicIcon],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.scss',
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
  @Output() viewDetails = new EventEmitter<Course>();

  private readonly whatsapp = inject(WhatsappService);

  get whatsappUrl(): string {
    return this.whatsapp.buildCourseEnquiryUrl(this.course);
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.course);
  }
}
