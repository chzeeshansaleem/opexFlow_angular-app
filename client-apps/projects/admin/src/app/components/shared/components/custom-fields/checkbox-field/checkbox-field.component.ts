import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, CheckboxFieldConfig } from '../field.interface';

@Component({
    selector: 'app-checkbox-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './checkbox-field.component.html',
    styleUrl: './checkbox-field.component.css',
})
export class CheckboxFieldComponent {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    newOption = '';

    isCheckboxField(field: FormField): field is CheckboxFieldConfig {
        return field.type === 'checkbox';
    }

    ngOnInit() {
        if (this.isCheckboxField(this.field)) {
            if (!this.field.options || this.field.options.length === 0) {
                this.field.options = ['Option 1', 'Option 2', 'Option 3'];
            }
            if (!this.field.selectedOptions) {
                this.field.selectedOptions = [];
            }
        }
    }

    addOption() {
        if (this.isCheckboxField(this.field) && this.newOption.trim()) {
            if (!this.field.options) {
                this.field.options = [];
            }
            this.field.options.push(this.newOption.trim());
            this.newOption = '';
            this.onFieldChange();
        }
    }

    removeOption(index: number) {
        if (this.isCheckboxField(this.field) && this.field.options) {
            this.field.options.splice(index, 1);
            this.onFieldChange();
        }
    }

    toggleOption(option: string) {
        if (this.isCheckboxField(this.field)) {
            if (!this.field.selectedOptions) {
                this.field.selectedOptions = [];
            }

            const index = this.field.selectedOptions.indexOf(option);
            if (index > -1) {
                this.field.selectedOptions.splice(index, 1);
            } else {
                this.field.selectedOptions.push(option);
            }
            this.onFieldChange();
        }
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }
}
