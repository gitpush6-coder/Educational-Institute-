import { TestBed } from '@angular/core/testing';
import { CourseService } from './course.service';

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseService);
  });

  it('should contain all 16 courses', () => {
    expect(service.courses().length).toBe(16);
  });

  it('should filter courses by search query and category', () => {
    service.setSearchQuery('Tally');
    expect(service.filteredCourses().map((c) => c.id)).toEqual(['tally-prime-gst']);

    service.resetCatalogFilters();
    service.setCategory('Programming & Tech');
    expect(service.filteredCourses().length).toBe(4);
  });

  it('should enforce DCA (2), ADCA (3), and MDCA (4) combo limits', () => {
    service.selectComboPlan('DCA');
    expect(service.requiredCount()).toBe(2);
    expect(service.toggleCourseInCombo('ms-office')).toBe(true);
    expect(service.toggleCourseInCombo('advanced-excel')).toBe(true);
    expect(service.isComboComplete()).toBe(true);
    // Prevent selecting a 3rd course in DCA
    expect(service.toggleCourseInCombo('tally-prime-gst')).toBe(false);
    expect(service.selectedCount()).toBe(2);

    // Allow deselection
    expect(service.toggleCourseInCombo('advanced-excel')).toBe(true);
    expect(service.isComboComplete()).toBe(false);
    expect(service.selectedCount()).toBe(1);

    // Upgrade to ADCA (3)
    service.selectComboPlan('ADCA');
    expect(service.requiredCount()).toBe(3);
    expect(service.toggleCourseInCombo('tally-prime-gst')).toBe(true);
    expect(service.toggleCourseInCombo('photoshop')).toBe(true);
    expect(service.isComboComplete()).toBe(true);
    expect(service.toggleCourseInCombo('coreldraw')).toBe(false);

    // Upgrade to MDCA (4)
    service.selectComboPlan('MDCA');
    expect(service.requiredCount()).toBe(4);
    expect(service.toggleCourseInCombo('coreldraw')).toBe(true);
    expect(service.isComboComplete()).toBe(true);

    // Switching back down to DCA resets incompatible 4-course selection
    service.selectComboPlan('DCA');
    expect(service.selectedCount()).toBe(0);
    expect(service.isComboComplete()).toBe(false);

    expect(service.toggleCourseInCombo('ms-office')).toBe(true);
    expect(service.toggleCourseInCombo('photoshop')).toBe(true);
    expect(service.isComboComplete()).toBe(true);

    service.clearComboSelection();
    expect(service.selectedCount()).toBe(0);
    expect(service.isComboComplete()).toBe(false);
  });
});
