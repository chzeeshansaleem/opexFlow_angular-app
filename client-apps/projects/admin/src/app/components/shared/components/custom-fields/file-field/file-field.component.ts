import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { FormField, FileFieldConfig } from '../field.interface';

@Component({
    selector: 'app-file-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './file-field.component.html',
    styleUrl: './file-field.component.css',
})
export class FileFieldComponent implements OnInit {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Input() isUploadMode: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();
    isDragging = false;

    ngOnInit() {
        // Auto-select first max size if not already set
        if (!this.field.min && this.maxSizeOptions.length > 0) {
            this.field.min = this.maxSizeOptions[0];
            this.onFieldChange();
        }

        if (!this.field.max && this.maxFilesOptions.length > 0) {
            this.field.max = this.maxFilesOptions[0];
            this.onFieldChange();
        }
    }

    // Upload mode properties
    uploadedFiles: any[] = [];
    title = '';
    link = '';

    // Dropdown states
    isMaxFilesDropdownOpen = false;
    isMaxSizeDropdownOpen = false;

    // Options arrays
    maxFilesOptions = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
    maxSizeOptions = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]; // You can change these to MB values like [1, 5, 10, 25, 50, 100]

    isFileField(field: FormField): field is FileFieldConfig {
        return field.type === 'file';
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }

    onFileSelected(event: any) {
        if (event.target.files && event.target.files.length > 0) {
            this.field.value = Array.from(event.target.files);
            this.onFieldChange();
        }
    }

    // Max Files Dropdown Methods
    toggleMaxFilesDropdown() {
        this.isMaxFilesDropdownOpen = !this.isMaxFilesDropdownOpen;
        // Close the other dropdown if open
        if (this.isMaxFilesDropdownOpen) {
            this.isMaxSizeDropdownOpen = false;
        }
    }

    closeMaxFilesDropdown(event: FocusEvent) {
        // Delay closing to allow click events on dropdown items
        setTimeout(() => {
            this.isMaxFilesDropdownOpen = false;
        }, 150);
    }

    selectMaxFiles(value: number) {
        this.field.max = value;
        this.isMaxFilesDropdownOpen = false;
        this.onFieldChange();
    }

    // Max Size Dropdown Methods
    toggleMaxSizeDropdown() {
        this.isMaxSizeDropdownOpen = !this.isMaxSizeDropdownOpen;
        // Close the other dropdown if open
        if (this.isMaxSizeDropdownOpen) {
            this.isMaxFilesDropdownOpen = false;
        }
    }

    closeMaxSizeDropdown(event: FocusEvent) {
        // Delay closing to allow click events on dropdown items
        setTimeout(() => {
            this.isMaxSizeDropdownOpen = false;
        }, 150);
    }

    selectMaxSize(value: number) {
        this.field.min = value;
        this.isMaxSizeDropdownOpen = false;
        this.onFieldChange();
    }

    // Toggle mode between Media and Upload
    selectMode(isUpload: boolean) {
        // This will be handled by the parent component
        this.onFieldChange();
    }

    // Upload mode methods
    onUploadFile(event: any) {
        if (event.target.files && event.target.files.length > 0) {
            const files = Array.from(event.target.files);
            this.uploadedFiles = [...this.uploadedFiles, ...files];
            this.onFieldChange();
        }
    }

    removeUploadedFile(index: number) {
        this.uploadedFiles.splice(index, 1);
        this.onFieldChange();
    }
    onDragOver(event: DragEvent) {
        event.preventDefault();
        this.isDragging = true;
    }

    onDragLeave(event: DragEvent) {
        event.preventDefault();
        this.isDragging = false;
    }

    onFileDrop(event: DragEvent) {
        event.preventDefault();
        this.isDragging = false;

        if (event.dataTransfer && event.dataTransfer.files.length > 0) {
            const files = Array.from(event.dataTransfer.files);
            this.uploadedFiles = [...this.uploadedFiles, ...files];

            // Optional: Store in field.value if needed
            this.field.value = this.uploadedFiles;

            this.onFieldChange();
            event.dataTransfer.clearData();
        }
    }
}
