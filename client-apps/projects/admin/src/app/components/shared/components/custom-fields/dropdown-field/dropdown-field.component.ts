import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import {
    FormField,
    DropdownFieldConfig,
    TextFieldConfig,
    NumberFieldConfig,
    TextareaFieldConfig,
    RadioFieldConfig,
} from '../field.interface';
import {
    ConditionalInputComponent,
    ConditionalInputConfig,
} from '../conditional-input/conditional-input.component';

// Add interface for field templates
interface FieldTemplate {
    type: string;
    label: string;
    icon: string;
    defaultConfig: Partial<FormField>;
}

@Component({
    selector: 'app-dropdown-field',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatIconModule,
        ConditionalInputComponent,
    ],
    templateUrl: './dropdown-field.component.html',
    styleUrl: './dropdown-field.component.css',
})
export class DropdownFieldComponent implements OnInit {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Input() fieldTemplates: FieldTemplate[] = []; // Add input for field templates
    @Output() fieldChange = new EventEmitter<FormField>();

    newOption = '';
    availableFields: FormField[] = [];

    isDropdownField(field: FormField): field is DropdownFieldConfig {
        return field.type === 'dropdown';
    }

    ngOnInit() {
        if (this.isDropdownField(this.field)) {
            if (!this.field.options || this.field.options.length === 0) {
                this.field.options = ['Option 1', 'Option 2', 'Option 3'];
            }
        }
        this.initializeAvailableFields();
    }

    addOption() {
        if (this.isDropdownField(this.field) && this.newOption.trim()) {
            if (!this.field.options) {
                this.field.options = [];
            }
            this.field.options.push(this.newOption.trim());
            this.newOption = '';
            this.onFieldChange();
        }
    }

    removeOption(index: number) {
        if (this.isDropdownField(this.field) && this.field.options) {
            this.field.options.splice(index, 1);
            this.onFieldChange();
        }
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }

    private initializeAvailableFields() {
        // Create sample available fields that can be dragged into conditional inputs
        this.availableFields = [
            {
                id: 'text-field-1',
                type: 'text',
                label: 'Additional Notes',
                customLabel: 'Please provide additional notes',
                placeholder: 'Enter your notes here...',
                required: false,
            } as TextFieldConfig,
            {
                id: 'number-field-1',
                type: 'number',
                label: 'Priority Level',
                customLabel: 'Set priority level (1-10)',
                placeholder: 'Enter priority level',
                min: 1,
                max: 10,
                required: true,
            } as NumberFieldConfig,
            {
                id: 'textarea-field-1',
                type: 'textarea',
                label: 'Detailed Description',
                customLabel: 'Provide a detailed description',
                placeholder: 'Enter detailed description...',
                required: false,
            } as TextareaFieldConfig,
            {
                id: 'radio-field-2',
                type: 'radio',
                label: 'Urgency Level',
                customLabel: 'How urgent is this issue?',
                options: ['Low', 'Medium', 'High', 'Critical'],
                required: true,
            } as RadioFieldConfig,
            {
                id: 'dropdown-field-1',
                type: 'dropdown',
                label: 'Assigned To',
                customLabel: 'Who should handle this?',
                options: [
                    'John Doe',
                    'Jane Smith',
                    'Mike Johnson',
                    'Sarah Wilson',
                ],
                required: true,
            } as DropdownFieldConfig,
        ];
    }

    onConditionalInputsChange(conditionalInputs: ConditionalInputConfig[]) {
        console.log('Conditional inputs changed:', conditionalInputs);
        // Here you can handle the conditional inputs data
        // For example, save it to the field or emit it to parent component
        if (this.isDropdownField(this.field)) {
            this.field.conditionalFields = conditionalInputs.map((ci) => ({
                id: ci.id,
                parentFieldId: ci.parentFieldId,
                selectedOption: ci.selectedOption,
                fields: ci.conditionalFields,
            }));
            this.onFieldChange();
        }
    }
}
