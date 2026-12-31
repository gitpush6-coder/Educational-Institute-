import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { ComboPlan, Course } from '../../core/models/course.model';
import { CourseService } from '../../core/services/course.service';
import { SeoService } from '../../core/services/seo.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { INSTITUTE_INFO } from '../../data/courses.data';
import { CourseCardComponent } from '../../shared/components/course-card/course-card.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, LucideDynamicIcon, CourseCardComponent, RevealOnScrollDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  readonly courseService = inject(CourseService);
  private readonly seo = inject(SeoService);
  private readonly whatsapp = inject(WhatsappService);

  readonly institute = INSTITUTE_INFO;
  readonly popularCourses = this.courseService.popularCourses;
  readonly comboPlans = this.courseService.comboPlans;

  readonly heroSkillCards = [
    { icon: 'file-text', label: 'MS Office', slot: 'tl' },
    { icon: 'calculator', label: 'Tally Prime + GST', slot: 'tr' },
    { icon: 'palette', label: 'Graphic Design', slot: 'ml' },
    { icon: 'compass', label: 'AutoCAD', slot: 'mr' },
    { icon: 'code', label: 'Coding', slot: 'bl' },
    { icon: 'brain', label: 'AI & ML', slot: 'br' },
  ] as const;

  readonly heroTechIcons = [
    { icon: 'terminal', label: 'Python', slot: 't1' },
    { icon: 'table', label: 'Excel', slot: 't2' },
    { icon: 'image', label: 'Photoshop', slot: 't3' },
    { icon: 'code', label: 'Coding </>', slot: 't4' },
    { icon: 'brain', label: 'AI Brain', slot: 't5' },
    { icon: 'calculator', label: 'Calculator', slot: 't6' },
  ] as const;

  readonly whyChooseItems = [
    {
      icon: 'laptop',
      title: 'Hands-On Practical Training',
      description: 'Learn every tool directly on the computer through guided lab exercises instead of rote theory.',
    },
    {
      icon: 'layers',
      title: 'Flexible Combo Pathways',
      description: 'Build your own DCA (2), ADCA (3), or MDCA (4) combo from 16 career-relevant courses.',
    },
    {
      icon: 'gift',
      title: 'Free English & Marathi Typing',
      description: 'Every combo package includes both English Typing and Marathi Typing at no extra charge.',
    },
    {
      icon: 'users',
      title: 'Student-Friendly Guidance',
      description: 'Clear explanations and supportive pace tailored for beginners, students, and job seekers.',
    },
    {
      icon: 'rocket',
      title: 'Modern Skill Mix',
      description: 'From Tally Prime and MS-Office to Photoshop, AutoCAD, AI-ML Basics, and Cyber Security.',
    },
    {
      icon: 'map-pin',
      title: 'Convenient Pune Location',
      description: 'Easy to reach at Mhasoba Chowk, Near Mhasoba Temple, Dattawadi, Pune - 411030.',
    },
  ] as const;

  readonly studentBenefits = [
    {
      icon: 'check-check',
      title: 'Job-Ready Office & Accounting Skills',
      detail: 'Build workplace confidence in MS-Office, Advanced Excel, Data Entry, Office Assistance, and Tally Prime with GST.',
    },
    {
      icon: 'palette',
      title: 'Creative & Technical Design Exposure',
      detail: 'Gain practical creative workflows in Photoshop, CorelDRAW, Illustrator, AutoCAD, and Video Editing.',
    },
    {
      icon: 'cpu',
      title: 'Future-Focused Tech Foundations',
      detail: 'Explore HTML with CSS, C Programming, Cyber Security, and AI-ML Basics alongside Soft Skills and BFSI.',
    },
  ] as const;

  ngOnInit(): void {
    this.seo.updatePageMeta(
      'Yash Computers | Build Your Skills. Shape Your Future.',
      'Yash Computers in Dattawadi, Pune offers 16 practical computer courses and customizable DCA, ADCA & MDCA combos with Free English and Marathi Typing.'
    );
  }

  openCourseDetails(course: Course): void {
    this.courseService.openCourseModal(course);
  }

  enquireComboPackage(plan: ComboPlan): void {
    const url = this.whatsapp.buildComboEnquiryUrl(plan, []);
    this.whatsapp.openWhatsApp(url);
  }
}
