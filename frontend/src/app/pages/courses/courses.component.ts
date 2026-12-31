import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { Course, CourseCategory } from '../../core/models/course.model';
import { CourseService } from '../../core/services/course.service';
import { SeoService } from '../../core/services/seo.service';
import { CourseCardComponent } from '../../shared/components/course-card/course-card.component';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [LucideDynamicIcon, CourseCardComponent],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.scss',
})
export class CoursesComponent implements OnInit {
  readonly courseService = inject(CourseService);
  private readonly seo = inject(SeoService);

  readonly categories = this.courseService.categories;
  readonly allCourses = this.courseService.courses;
  readonly filteredCourses = this.courseService.filteredCourses;
  readonly showAllCourses = signal(false);

  readonly hasActiveFilter = computed(
    () =>
      Boolean(this.courseService.searchQuery().trim()) ||
      this.courseService.selectedCategory() !== 'All'
  );

  readonly visibleCourses = computed(() => {
    const filtered = this.filteredCourses();
    if (this.hasActiveFilter() || this.showAllCourses()) {
      return filtered;
    }
    // Prioritise the 7 featured courses first, then show the remaining 9 on click
    const featured = filtered.filter((c) => c.isPopular);
    return featured.length >= 7 ? featured.slice(0, 7) : filtered.slice(0, 7);
  });

  readonly hiddenCoursesCount = computed(() =>
    Math.max(0, this.filteredCourses().length - this.visibleCourses().length)
  );

  ngOnInit(): void {
    this.seo.updatePageMeta(
      'Courses | Yash Computers, Dattawadi, Pune',
      'Explore computer courses at Yash Computers in Dattawadi, Pune—filter by category, search by name, view details, and enquire on WhatsApp.'
    );
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.courseService.setSearchQuery(value);
  }

  selectCategory(category: CourseCategory | 'All'): void {
    this.courseService.setCategory(category);
  }

  openCourseDetails(course: Course): void {
    this.courseService.openCourseModal(course);
  }

  toggleShowAllCourses(): void {
    this.showAllCourses.update((v) => !v);
  }
}
