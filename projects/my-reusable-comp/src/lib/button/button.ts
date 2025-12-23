import { Component, Input } from '@angular/core';

@Component({
  selector: 'lib-button',
  standalone: true,
  templateUrl: './button.html',
  styleUrls: ['./button.css']
})
export class ButtonComponent {

  @Input() btnClass: string = 'btn-primary';

  @Input() disabled: boolean = false;

}
