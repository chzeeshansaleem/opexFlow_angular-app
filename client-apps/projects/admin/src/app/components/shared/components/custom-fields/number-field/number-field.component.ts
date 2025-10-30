import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, NumberFieldConfig } from '../field.interface';

@Component({
    selector: 'app-number-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './number-field.component.html',
    styleUrl: './number-field.component.css',
})
export class NumberFieldComponent {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    isNumberField(field: FormField): field is NumberFieldConfig {
        return field.type === 'number';
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }
}
