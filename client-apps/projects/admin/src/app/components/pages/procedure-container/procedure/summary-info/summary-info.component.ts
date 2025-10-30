import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-summary-info',
    templateUrl: './summary-info.component.html',
    styleUrls: ['./summary-info.component.css'],
    imports: [CommonModule, FormsModule],
    standalone: true,
})
export class SummaryInfoComponent {
    @Input() infoText: string = 'No information available for this procedure.';
    @Input() disabled: boolean = false;
    @Output() infoTextChange = new EventEmitter<string>();
    @Output() saveInfo = new EventEmitter<string>();

    isEditing = false;

    toggleEdit(): void {
        if (this.disabled) return;

        if (this.isEditing) {
            // Save changes - emit save event
            this.saveInfo.emit(this.infoText);
        }
        this.isEditing = !this.isEditing;
    }

    onInfoTextChange(value: string) {
        if (this.disabled) return;
        this.infoText = value;
        this.infoTextChange.emit(value);
    }
}
