import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-guide-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './guide-card.component.html',
})
export class GuideCardComponent {
    @Input() title = '';
    @Input() subtitle = '';
    @Input() date = '';
}
