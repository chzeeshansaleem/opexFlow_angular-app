import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ActionOption {
    id: string;
    label: string;
    type: 'email' | 'text' | 'navigation' | 'end' | 'custom';
    requiresRecipient?: boolean;
    requiresMessage?: boolean;
    requiresTemplate?: boolean;
    template?: string;
}

export interface ActionFieldValue {
    selectedAction: string;
    recipient?: string;
    message?: string;
    template?: string;
    priority?: 'low' | 'medium' | 'high';
    urgent?: boolean;
}

@Component({
    selector: 'app-action-field',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './action-field.component.html',
    styleUrls: ['./action-field.component.css'],
})
export class ActionFieldComponent implements OnInit {
    @Input() value: ActionFieldValue = {
        selectedAction: '',
        recipient: '',
        message: '',
        template: '',
        priority: 'medium',
        urgent: false,
    };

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

    @Output() valueChange = new EventEmitter<ActionFieldValue>();
    @Output() delete = new EventEmitter<void>();

    selectedActionOption?: ActionOption;
    recipientSource: 'manual' | 'field' | 'saved' = 'manual';
    errorMessage = '';
    hasError = false;
    hasRecipientError = false;

    ngOnInit() {
        this.updateSelectedAction();
    }

    get showRecipientOptions(): boolean {
        return (
            this.selectedActionOption?.requiresRecipient === true &&
            this.selectedActionOption?.type === 'email'
        );
    }

    get showTemplateVariables(): boolean {
        return this.selectedActionOption?.requiresMessage === true;
    }

    onActionChange(event: Event) {
        const target = event.target as HTMLSelectElement;
        this.value.selectedAction = target.value;
        this.updateSelectedAction();
        this.validateField();
        this.onValueChange();
    }

    onValueChange() {
        this.validateField();
        this.valueChange.emit(this.value);
    }

    onTemplateChange() {
        if (this.value.template) {
            const template = this.availableTemplates.find(
                (t) => t.id === this.value.template
            );
            if (template) {
                this.value.message = template.content;
            }
        }
        this.onValueChange();
    }

    setRecipientSource(source: 'manual' | 'field' | 'saved') {
        this.recipientSource = source;
        // Here you would implement logic to show field selector or saved recipients
        this.onValueChange();
    }

    insertVariable(variable: string) {
        if (this.value.message) {
            this.value.message += ' ' + variable;
        } else {
            this.value.message = variable;
        }
        this.onValueChange();
    }

    onDelete() {
        this.delete.emit();
    }

    private updateSelectedAction() {
        this.selectedActionOption = this.availableActions.find(
            (action) => action.id === this.value.selectedAction
        );
    }

    private validateField() {
        this.hasError = false;
        this.hasRecipientError = false;
        this.errorMessage = '';

        if (!this.value.selectedAction) {
            this.hasError = true;
            this.errorMessage = 'Please select an action';
            return;
        }

        if (
            this.selectedActionOption?.requiresRecipient &&
            !this.value.recipient
        ) {
            this.hasRecipientError = true;
            this.errorMessage = 'Recipient is required for this action';
            return;
        }

        if (this.selectedActionOption?.requiresMessage && !this.value.message) {
            this.hasError = true;
            this.errorMessage = 'Message is required for this action';
            return;
        }
    }
}
