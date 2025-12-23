import { Component, Input } from '@angular/core';

@Component({
  selector: 'lib-card',
  standalone: true,
  templateUrl: './card.html',
  styleUrls: ['./card.css']
})
export class CardComponent {

  @Input() title?: string;

  @Input() footer?: string;

  @Input() cardClass: string = '';

}
