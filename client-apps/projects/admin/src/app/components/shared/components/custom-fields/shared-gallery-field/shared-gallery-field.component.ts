import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { FormField, BaseFieldConfig } from '../field.interface';

export interface GalleryOption {
    id: string;
    text: string;
    image?: File;
    imageUrl?: string;
    imageTitle?: string;
}

export interface GalleryFieldConfig extends BaseFieldConfig {
    type: 'gallery';
    instruction?: string;
    addDescription?: boolean;
    description?: string;
    galleryOptions?: GalleryOption[];
}

@Component({
    selector: 'app-shared-gallery-field',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule, MatButtonModule],
    templateUrl: './shared-gallery-field.component.html',
    styleUrl: './shared-gallery-field.component.css',
})
export class SharedGalleryFieldComponent implements OnInit {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    isGalleryField(field: FormField): field is GalleryFieldConfig {
        return field.type === 'gallery';
    }

    ngOnInit() {
        if (this.isGalleryField(this.field)) {
            if (!this.field.galleryOptions) {
                this.field.galleryOptions = [];
            }
            // Add one default empty option if no options exist
            if (this.field.galleryOptions.length === 0) {
                this.addNewOption();
            }
        }
    }

    getOptions(): GalleryOption[] {
        if (this.isGalleryField(this.field)) {
            return this.field.galleryOptions || [];
        }
        return [];
    }

    addNewOption() {
        if (this.isGalleryField(this.field)) {
            if (!this.field.galleryOptions) {
                this.field.galleryOptions = [];
            }

            const newOption: GalleryOption = {
                id: `option_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                text: '',
                image: undefined,
                imageUrl: undefined,
                imageTitle: '',
            };

            this.field.galleryOptions.push(newOption);
            this.onFieldChange();
        }
    }

    removeOption(optionId: string) {
        if (this.isGalleryField(this.field) && this.field.galleryOptions) {
            this.field.galleryOptions = this.field.galleryOptions.filter(
                (option) => option.id !== optionId
            );
            this.onFieldChange();
        }
    }

    onFileSelected(event: any, option: GalleryOption) {
        const file = event.target.files[0];
        if (file) {
            option.image = file;
            option.imageTitle = file.name;

            // Create preview URL
            const reader = new FileReader();
            reader.onload = (e: any) => {
                option.imageUrl = e.target.result;
                this.onFieldChange();
            };
            reader.readAsDataURL(file);
        }
    }

    removeImage(option: GalleryOption) {
        option.image = undefined;
        option.imageUrl = undefined;
        option.imageTitle = '';
        this.onFieldChange();
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }

    onInstructionChange(event: Event) {
        const target = event.target as HTMLInputElement;
        if (this.isGalleryField(this.field)) {
            this.field.instruction = target.value;
            this.onFieldChange();
        }
    }

    onDescriptionChange(event: Event) {
        const target = event.target as HTMLInputElement;
        if (this.isGalleryField(this.field)) {
            this.field.description = target.value;
            this.onFieldChange();
        }
    }

    onOptionTextChange(option: GalleryOption, event: Event) {
        const target = event.target as HTMLInputElement;
        option.text = target.value;
        this.onFieldChange();
    }

    trackByOption(index: number, option: GalleryOption): string {
        return option.id;
    }
}
