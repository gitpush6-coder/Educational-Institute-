import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { SeoService } from '../../core/services/seo.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import {
  ABOUT_APPROACH_CARDS,
  ABOUT_FAQS,
  ABOUT_GOOGLE_RATING,
  ABOUT_LEARNING_AREAS,
  ABOUT_WHY_CHOOSE,
  resolveLearningAreaCourses,
} from './about.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, LucideDynamicIcon, RevealOnScrollDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly learningAreas = ABOUT_LEARNING_AREAS.map((area) => ({
    ...area,
    courseNames: resolveLearningAreaCourses(area.courseIds),
  }));
  readonly approachCards = ABOUT_APPROACH_CARDS;
  readonly whyChooseItems = ABOUT_WHY_CHOOSE;
  readonly googleRating = ABOUT_GOOGLE_RATING;
  readonly faqs = ABOUT_FAQS;
  readonly stars = [1, 2, 3, 4, 5] as const;

  readonly openFaqIndex = signal<number | null>(null);

  ngOnInit(): void {
    this.seo.updatePageMeta(
      'About Us | Yash Computers, Dattawadi, Pune',
      'Learn about Yash Computers in Dattawadi, Pune—our 5 learning domains across 16 courses, learning approach, Google rating, and frequently asked questions.'
    );
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }
}
