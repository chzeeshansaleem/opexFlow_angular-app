import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FilterOption {
    value: string;
    label: string;
    icon: string; // SVG path data
}

export interface SearchFilterData {
    searchQuery: string;
    selectedFilter: string;
}

@Component({
    selector: 'app-event-type',
    imports: [FormsModule, CommonModule],
    templateUrl: './event-type.component.html',
    styleUrl: './event-type.component.css',
})
export class EventTypeComponent implements OnInit {
    @Input() filterOptions: FilterOption[] = [
        {
            value: 'task',
            label: 'Task',
            icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
        },
        {
            value: 'action',
            label: 'Action',
            icon: 'M13 10V3L4 14h7v7l9-11h-7z',
        },
        {
            value: 'training',
            label: 'Training',
            icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
        },
    ];

    @Input() placeholder: string = 'Search';
    @Input() defaultFilter?: string;

    @Output() searchChange = new EventEmitter<SearchFilterData>();

    searchQuery: string = '';
    selectedFilter: string = '';

    ngOnInit() {
        // Set default filter - use provided default or first option
        this.selectedFilter =
            this.defaultFilter || this.filterOptions[0]?.value || '';
        this.emitSearchChange();
    }

    // Method called when search input changes
    onSearchChange() {
        this.emitSearchChange();
    }

    // Method called when filter option changes
    onFilterChange() {
        this.emitSearchChange();
    }

    // Emit search and filter data to parent component
    private emitSearchChange() {
        this.searchChange.emit({
            searchQuery: this.searchQuery,
            selectedFilter: this.selectedFilter,
        });
    }

    // Method to get current search data
    getSearchData(): SearchFilterData {
        return {
            searchQuery: this.searchQuery,
            selectedFilter: this.selectedFilter,
        };
    }

    // Method to clear search
    clearSearch() {
        this.searchQuery = '';
        this.emitSearchChange();
    }

    // Method to reset filters
    resetFilters() {
        this.selectedFilter =
            this.defaultFilter || this.filterOptions[0]?.value || '';
        this.emitSearchChange();
    }

    // Method to update filter options dynamically
    updateFilterOptions(newOptions: FilterOption[], newDefault?: string) {
        this.filterOptions = newOptions;
        if (newDefault) {
            this.defaultFilter = newDefault;
        }

        // Reset to new default if current selection is no longer valid
        const currentFilterExists = this.filterOptions.some(
            (option) => option.value === this.selectedFilter
        );
        if (!currentFilterExists) {
            this.selectedFilter =
                this.defaultFilter || this.filterOptions[0]?.value || '';
            this.emitSearchChange();
        }
    }

    // TrackBy function for better performance with ngFor
    trackByValue(index: number, item: FilterOption): string {
        return item.value;
    }
}
