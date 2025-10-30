import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    ActionFieldComponent,
    ActionFieldValue,
    ActionOption,
} from './action-field.component';

@Component({
    selector: 'app-action-field-container',
    standalone: true,
    imports: [CommonModule, ActionFieldComponent],
    templateUrl: './action-field-container.component.html',
    styleUrls: ['./action-field-container.component.css'],
})
export class ActionFieldContainerComponent {
    @Input() actions: ActionFieldValue[] = [];
    @Input() availableActions: ActionOption[] = [
        {
            id: 'send_email',
            label: 'Send Email',
            type: 'email',
            requiresRecipient: true,
            requiresMessage: true,
        },
        {
            id: 'send_text',
            label: 'Send Text',
            type: 'text',
            requiresRecipient: true,
            requiresMessage: true,
        },
        { id: 'go_to_next', label: 'Go to next section', type: 'navigation' },
        { id: 'go_to_end', label: 'Go to end', type: 'end' },
        {
            id: 'custom_action',
            label: 'Custom Action',
            type: 'custom',
            requiresMessage: true,
        },
    ];
    @Input() availableTemplates: Array<{
        id: string;
        name: string;
        content: string;
    }> = [
        {
            id: 'escalation',
            name: 'Standard Escalation',
            content:
                'Issue requires immediate attention. Please review and take action.',
        },
        {
            id: 'notification',
            name: 'General Notification',
            content: 'This is a notification about the current task.',
        },
        {
            id: 'reminder',
            name: 'Reminder',
            content: 'Please complete this task as soon as possible.',
        },
    ];

    @Output() actionsChange = new EventEmitter<ActionFieldValue[]>();

    draggedIndex: number = -1;

    addAction() {
        const newAction: ActionFieldValue = {
            selectedAction: '',
            recipient: '',
            message: '',
            template: '',
            priority: 'medium',
            urgent: false,
        };

        this.actions = [...this.actions, newAction];
        this.actionsChange.emit(this.actions);
    }

    removeAction(index: number) {
        this.actions = this.actions.filter((_, i) => i !== index);
        this.actionsChange.emit(this.actions);
    }

    onActionChange(index: number, value: ActionFieldValue) {
        this.actions[index] = value;
        this.actionsChange.emit(this.actions);
    }

    trackByIndex(index: number): number {
        return index;
    }
}
