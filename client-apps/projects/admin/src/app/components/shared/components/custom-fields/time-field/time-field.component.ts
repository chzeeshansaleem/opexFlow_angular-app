import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, TimeFieldConfig } from '../field.interface';

@Component({
    selector: 'app-time-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './time-field.component.html',
    styleUrl: './time-field.component.css',
})
export class TimeFieldComponent {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    isTimeField(field: FormField): field is TimeFieldConfig {
        return field.type === 'time';
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }
    onTimeChange(event: any, field: any) {
        field.value = event.target.value;
        this.onFieldChange();
    }

    onTimeBlur(field: any) {
        // If no value selected, revert to text mode to show placeholder again
        if (!field.value) {
            field.showTimePicker = false;
        }
    }
}
