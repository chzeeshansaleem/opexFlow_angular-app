import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-modal-wrapper',
    standalone: true,
    templateUrl: './modal-wrapper.component.html',
    imports: [CommonModule],
})
export class ModalWrapperComponent {
    @Input() width = 'w-[596px]';
    @Input() height = 'h-[420px]';
    @Input() title = '';
    @Input() showClose = true;
    @Input() showFooter = true;
    @Input() background = 'bg-white';
    @Input() cancelText = 'Cancel';
    @Input() confirmText = 'Save';
    @Output() closeModal = new EventEmitter<void>();
    @Output() onConfirm = new EventEmitter<boolean>();

    close() {
        this.closeModal.emit();
    }

    handleBackdropClick() {
        this.closeModal.emit();
    }
}
