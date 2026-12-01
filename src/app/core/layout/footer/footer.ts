import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../shared/ui/icon/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { FOOTER_CONTENT } from './footer-content';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon, TranslatePipe],
  templateUrl: './footer.html',
  host: { class: 'block mt-16 border-t border-line bg-surface' },
})
export class Footer {
  protected readonly content = FOOTER_CONTENT;
}
