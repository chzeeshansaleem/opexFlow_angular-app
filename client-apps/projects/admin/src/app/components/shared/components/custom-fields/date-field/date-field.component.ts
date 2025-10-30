import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, DateFieldConfig } from '../field.interface';

@Component({
    selector: 'app-date-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './date-field.component.html',
    styleUrl: './date-field.component.css',
})
export class DateFieldComponent {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    isDateField(field: FormField): field is DateFieldConfig {
        return field.type === 'date';
    }

    onDateChange(event: any, field: any) {
        field.value = event.target.value;
        this.onFieldChange();
    }

    onDateBlur(field: any) {
        // If no value selected, revert to text mode to show placeholder again
        if (!field.value) {
            field.showDatePicker = false;
        }
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }
}
