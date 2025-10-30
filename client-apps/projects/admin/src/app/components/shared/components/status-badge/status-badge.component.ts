import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-status-badge',
    standalone: true,
    imports: [CommonModule],
    template: `
        <span
            class="inline-block text-xs font-medium rounded-full px-2 py-0.5 border w-auto"
            [ngClass]="getStatusClass(status)"
        >
            {{ status }}
        </span>
    `,
})
export class StatusBadgeComponent {
    @Input() status!: string;

    getStatusClass(status: string): string {
        switch (status) {
            case 'In draft':
                return 'bg-white text-orange-300 border border-orange-300 hover:bg-orange-300 hover:text-white';
            case 'Pending Approval':
                return 'bg-white text-yellow-300 border border-yellow-300 hover:bg-yellow-300 hover:text-white';
            case 'Paused':
                return 'bg-gray-200 text-link-muted border border-ui-grey hover:text-white';
            case 'Live':
                return 'bg-white text-green-300 border border-green-300 hover:bg-green-300 hover:text-white';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    }
}
