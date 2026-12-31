import { Injectable, computed, signal } from '@angular/core';
import { ComboCode, ComboPlan, Course, CourseCategory } from '../models/course.model';
import { COMBO_PLANS, COURSES_DATA, COURSE_CATEGORIES } from '../../data/courses.data';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  readonly courses = signal<readonly Course[]>(COURSES_DATA);
  readonly categories: readonly CourseCategory[] = COURSE_CATEGORIES;
  readonly comboPlans: readonly ComboPlan[] = COMBO_PLANS;

  // Course catalog filter state
  readonly searchQuery = signal<string>('');
  readonly selectedCategory = signal<CourseCategory | 'All'>('All');

  readonly filteredCourses = computed<readonly Course[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.courses().filter((course) => {
      const matchesCategory = category === 'All' || course.category === category;
      const matchesQuery =
        !query ||
        course.name.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.skills.some((skill) => skill.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  });

  readonly popularCourses = computed<readonly Course[]>(() =>
    this.courses().filter((course) => course.isPopular)
  );

  // Interactive Combo Builder state
  readonly activeComboCode = signal<ComboCode>('DCA');
  readonly selectedComboCourseIds = signal<string[]>([]);
  readonly comboStudentName = signal<string>('');

  readonly activeComboPlan = computed<ComboPlan>(() => {
    const code = this.activeComboCode();
    return this.comboPlans.find((plan) => plan.code === code) ?? this.comboPlans[0];
  });

  readonly selectedComboCourses = computed<Course[]>(() => {
    const ids = this.selectedComboCourseIds();
    const courseMap = new Map(this.courses().map((c) => [c.id, c]));
    return ids.map((id) => courseMap.get(id)).filter((c): c is Course => Boolean(c));
  });

  readonly selectedCount = computed<number>(() => this.selectedComboCourseIds().length);
  readonly requiredCount = computed<number>(() => this.activeComboPlan().requiredCourses);
  readonly remainingCount = computed<number>(() =>
    Math.max(0, this.requiredCount() - this.selectedCount())
  );
  readonly isComboComplete = computed<boolean>(
    () => this.selectedCount() === this.requiredCount()
  );
  readonly isLimitReached = computed<boolean>(
    () => this.selectedCount() >= this.requiredCount()
  );

  // Course Detail Modal state
  readonly modalCourse = signal<Course | null>(null);

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  setCategory(category: CourseCategory | 'All'): void {
    this.selectedCategory.set(category);
  }

  resetCatalogFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('All');
  }

  selectComboPlan(code: ComboCode): void {
    this.activeComboCode.set(code);
    const plan = this.comboPlans.find((p) => p.code === code);
    if (!plan) return;

    // Reset incompatible previous selections when switching to a smaller combo tier
    const current = this.selectedComboCourseIds();
    if (current.length > plan.requiredCourses) {
      this.selectedComboCourseIds.set([]);
    }
  }

  isCourseInCombo(courseId: string): boolean {
    return this.selectedComboCourseIds().includes(courseId);
  }

  toggleCourseInCombo(courseId: string): boolean {
    const current = this.selectedComboCourseIds();
    if (current.includes(courseId)) {
      this.selectedComboCourseIds.set(current.filter((id) => id !== courseId));
      return true;
    }

    if (current.length >= this.requiredCount()) {
      return false;
    }

    this.selectedComboCourseIds.set([...current, courseId]);
    return true;
  }

  clearComboSelection(): void {
    this.selectedComboCourseIds.set([]);
  }

  setComboStudentName(name: string): void {
    this.comboStudentName.set(name);
  }

  openCourseModal(course: Course): void {
    this.modalCourse.set(course);
  }

  closeCourseModal(): void {
    this.modalCourse.set(null);
  }
}
