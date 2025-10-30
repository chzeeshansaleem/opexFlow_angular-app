import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, TextareaFieldConfig } from '../field.interface';

@Component({
    selector: 'app-textarea-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './textarea-field.component.html',
    styleUrl: './textarea-field.component.css',
})
export class TextareaFieldComponent {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    isTextareaField(field: FormField): field is TextareaFieldConfig {
        return field.type === 'textarea';
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }
}
