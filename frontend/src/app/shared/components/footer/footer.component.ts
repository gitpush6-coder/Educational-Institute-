import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { INSTITUTE_INFO } from '../../../data/courses.data';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LucideDynamicIcon],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly whatsapp = inject(WhatsappService);

  readonly institute = INSTITUTE_INFO;
  readonly whatsappUrl = this.whatsapp.buildGeneralEnquiryUrl();
  readonly currentYear = new Date().getFullYear();
}
