import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, TextFieldConfig } from '../field.interface';

@Component({
    selector: 'app-text-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './text-field.component.html',
    styleUrl: './text-field.component.css',
})
export class TextFieldComponent {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    isTextField(field: FormField): field is TextFieldConfig {
        return field.type === 'text';
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }
}
