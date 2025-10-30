import { CommonModule } from '@angular/common';
import {
    Component,
    EventEmitter,
    Input,
    Output,
    ViewChild,
    OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilesPreviewComponent } from '../files-preview/files-preview.component';
import { ModalWrapperComponent } from '../modal-wrapper/modal-wrapper.component';

@Component({
    selector: 'app-upload-guide',
    templateUrl: './upload-guide.component.html',
    styleUrls: ['./upload-guide.component.css'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ModalWrapperComponent,
        FilesPreviewComponent,
    ],
})
export class UploadGuideComponent implements OnInit {
    @Input() hasExistingGuides = false;
    @Input() autoOpenModal = false;

    isModalOpen = false;
    isUploadMode = true;
    externalLink = '';
    uploadedFiles: File[] = [];

    guideName = '';
    guideVersion = '';
    selectedProcedure = '';

    @Output() guideAdded = new EventEmitter<any>();
    @ViewChild('fileInput') fileInput: any;

    ngOnInit() {
        // Auto-open modal if hasExistingGuides is true
        if (this.hasExistingGuides || this.autoOpenModal) {
            this.openModal();
        }
    }

    openModal() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
        this.reset();
    }

    addFiles(e: any) {
        if (e) {
            this.addGuide();
        }
    }
    selectMode(isUpload: boolean) {
        this.isUploadMode = isUpload;
    }

    handleFileChange(event: any) {
        const files = event.target.files;
        for (let i = 0; i < files.length; i++) {
            this.uploadedFiles.push(files[i]);
        }
    }

    removeFile(index: number) {
        this.uploadedFiles.splice(index, 1);
    }

    addGuide() {
        const payload = {
            name: this.guideName,
            version: this.guideVersion,
            procedure: this.selectedProcedure,
            files: this.isUploadMode ? this.uploadedFiles : [],
            externalLink: !this.isUploadMode ? this.externalLink : '',
            mode: this.isUploadMode ? 'upload' : 'external',
        };
        this.guideAdded.emit(payload);
        this.closeModal();
    }

    reset() {
        this.isUploadMode = true;
        this.externalLink = '';
        this.uploadedFiles = [];
        this.guideName = '';
        this.guideVersion = '';
        this.selectedProcedure = '';
    }
}
