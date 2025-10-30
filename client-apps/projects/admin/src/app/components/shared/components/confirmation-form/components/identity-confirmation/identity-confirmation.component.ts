import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-identity-confirmation',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './identity-confirmation.component.html',
    styleUrl: './identity-confirmation.component.css',
})
export class IdentityConfirmationComponent {
    @Input() requestIdentityConfirmation: boolean = false;
    @Output() requestIdentityConfirmationChange = new EventEmitter<boolean>();
    @Output() requestIdentityConfirmationChangeEvent = new EventEmitter<boolean>();

    ngOnInit() {
        // If identity confirmation data is provided, populate the form
        if (typeof this.requestIdentityConfirmation === 'boolean') {
            this.populateFormWithData(this.requestIdentityConfirmation);
        }
    }

    ngOnChanges(changes: any) {
        // Handle changes to requestIdentityConfirmation input
        if (changes.requestIdentityConfirmation && typeof changes.requestIdentityConfirmation.currentValue === 'boolean') {
            this.populateFormWithData(changes.requestIdentityConfirmation.currentValue);
        }
    }

    // Populate form with existing data
    private populateFormWithData(value: boolean) {
        console.log('Populating identity confirmation form with data:', value);
        // The checkbox will automatically update due to two-way binding
    }

    onValueChange(value: boolean) {
        this.requestIdentityConfirmationChange.emit(value);
        this.requestIdentityConfirmationChangeEvent.emit(value);
    }
}
