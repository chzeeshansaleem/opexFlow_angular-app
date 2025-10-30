import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-files-preview',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './files-preview.component.html',
    styleUrls: ['./files-preview.component.css'],
})
export class FilesPreviewComponent {
    @Input() files: File[] = [];
    @Output() removeFile = new EventEmitter<number>();

    getFileExtension(fileName: string): string {
        return fileName.split('.').pop()?.toLowerCase() || '';
    }

    getDisplayName(name: string): string {
        return name.length > 4 ? name.substring(0, 4) + '...' : name;
    }

    getFileSrc(file: File): string {
        return window.URL.createObjectURL(file);
    }

    onRemoveFile(index: number) {
        this.removeFile.emit(index);
    }
}
