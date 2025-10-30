import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Procedure } from '../../../services/procedure.service';

@Component({
    selector: 'app-procedure-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './procedure-card.component.html',
})
export class ProcedureCardComponent {
    @Input() procedure!: Procedure;

    formatDate(dateString: string): string {
        if (!dateString) return 'Unknown';

        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return 'Invalid date';

            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
        } catch (error) {
            return 'Invalid date';
        }
    }
}
