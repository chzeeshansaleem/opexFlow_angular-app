// date-range.component.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-date-range',
    templateUrl: './date-range.component.html',
    styleUrls: ['./date-range.component.css'],
    imports: [FormsModule, CommonModule],
})
export class DateRangeComponent {
    fromDate: string = '';
    toDate: string = '';

    constructor() {}

    // Method to open date picker programmatically
    openDatePicker(input: HTMLInputElement) {
        input.showPicker();
    }

    // Optional: Add methods for date validation or formatting
    onFromDateChange(event: any) {
        this.fromDate = event.target.value;
        // Add any custom logic here
    }

    onToDateChange(event: any) {
        this.toDate = event.target.value;
        // Add any custom logic here
    }

    // Optional: Method to get the date range
    getDateRange() {
        return {
            from: this.fromDate,
            to: this.toDate,
        };
    }

    // Optional: Method to clear dates
    clearDates() {
        this.fromDate = '';
        this.toDate = '';
    }
}
