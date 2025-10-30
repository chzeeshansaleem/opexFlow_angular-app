import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CollaboratorsTeamsComponent } from '../../../../shared/components/collaborators-teams/collaborators-teams.component';
import { DateRangeComponent } from '../../../../shared/components/date-range/date-range.component';
import {
    EventTypeComponent,
    FilterOption,
    SearchFilterData,
} from '../../../../shared/components/event-type/event-type.component';
import { ModalWrapperComponent } from '../../../../shared/components/modal-wrapper/modal-wrapper.component';
interface Activity {
    id: string;
    user: string;
    userInitials: string;
    userColor: string;
    action: string;
    date: string;
    status: string;
    steps: number;
}
interface SelectableItem {
    id: string;
    name: string;
    type?: string;
    selected?: boolean;
}
@Component({
    selector: 'app-submitted-reports',
    imports: [
        CommonModule,
        FormsModule,
        ModalWrapperComponent,
        DateRangeComponent,
        EventTypeComponent,
        CollaboratorsTeamsComponent,
    ],
    templateUrl: './submitted-reports.component.html',
    styleUrl: './submitted-reports.component.css',
})
export class SubmittedReportsComponent {
    searchText = '';
    isModalOpen = false;
    selectedFilter: any = null;
    modalTitle = '';
    activities: Activity[] = [
        {
            id: '1',
            user: 'Tablet Hovis',
            userInitials: 'TH',
            userColor: '#3b82f6',
            action: 'submitted a report',
            date: 'February 28 2024, 9:50 AM',
            status: 'Very greasy',
            steps: 0,
        },
        {
            id: '2',
            user: 'Tablet Hovis',
            userInitials: 'TH',
            userColor: '#3b82f6',
            action: 'submitted a report',
            date: 'February 28 2024, 9:50 AM',
            status: 'Very greasy',
            steps: 0,
        },
    ];

    activeFilters = [
        { type: 'date', label: 'Date' },
        { type: 'event', label: 'Event type' },
        { type: 'collaborator', label: 'Collaborator' },
        { type: 'team', label: 'Team' },
    ];

    getIconName(type: string): string {
        switch (type) {
            case 'team':
                return 'users';
            case 'date':
                return 'users';
            case 'event':
                return 'users';
            case 'collaborator':
                return 'users';
            default:
                return 'default-icon';
        }
    }

    // Customize confirm text based on filter type
    getConfirmText(type: string): string {
        switch (type) {
            case 'collaborator':
                return 'Add Filter';
            case 'date':
                return 'Add Filter';
            case 'event':
                return 'Add Filter';
            case 'team':
                return 'Add Filter';
            default:
                return 'Add Filter';
        }
    }

    // Click handler for each filter
    openModal(filter: any): void {
        this.selectedFilter = filter;
        this.modalTitle = `Select ${filter?.label}`;
        this.isModalOpen = true;
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.selectedFilter = null;
    }

    defaultFilter = 'task';
    searchPlaceholder = 'Search';

    // Define different sets of filter options
    taskFilterOptions: FilterOption[] = [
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

    projectFilterOptions: FilterOption[] = [
        {
            value: 'active',
            label: 'Active',
            icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
        {
            value: 'completed',
            label: 'Completed',
            icon: 'M5 13l4 4L19 7',
        },
        {
            value: 'archived',
            label: 'Archived',
            icon: 'M5 8a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V8z',
        },
    ];

    currentFilterOptions = this.taskFilterOptions;

    onSearchChange(data: SearchFilterData) {
        console.log('Search changed:', data);
        // Handle the search and filter changes
    }

    switchToProjectFilters() {
        this.currentFilterOptions = this.projectFilterOptions;
        this.defaultFilter = 'active';
    }

    switchToTaskFilters() {
        this.currentFilterOptions = this.taskFilterOptions;
        this.defaultFilter = 'task';
    }

    collaborators: SelectableItem[] = [
        { id: '1', name: 'Adele Simons', selected: true },
        { id: '2', name: 'Andrew Oprea', selected: false },
        { id: '3', name: 'Alexandre Martin', selected: false },
        { id: '4', name: 'Berta Bellarmine', selected: false },
        { id: '5', name: 'Bola Ahmed', selected: false },
        { id: '6', name: 'Bassey Frimpong', selected: false },
        { id: '7', name: 'Cherry Wine', selected: false },
        { id: '8', name: 'Consally Fontaine', selected: false },
    ];

    groups: SelectableItem[] = [
        { id: '1', name: 'Superusers', selected: true },
        { id: '2', name: 'Technicians (Level 1)', selected: false },
        { id: '3', name: 'Biological Safety', selected: false },
        { id: '4', name: 'Leadership', selected: false },
        { id: '5', name: 'Shift Supervisor', selected: false },
        { id: '6', name: 'Line 1', selected: false },
        { id: '7', name: 'Line 2', selected: false },
        { id: '8', name: 'Safety', selected: false },
    ];

    selectedCollaborators: SelectableItem[] = [];
    selectedGroups: SelectableItem[] = [];

    onCollaboratorsChange(selected: SelectableItem[]) {
        this.selectedCollaborators = selected;
        console.log('Selected collaborators:', selected);
    }

    onGroupsChange(selected: SelectableItem[]) {
        this.selectedGroups = selected;
        console.log('Selected groups:', selected);
    }

    getModalHeight(type: string): string {
        switch (type) {
            case 'collaborator':
            case 'team':
                return 'h-[554px]'; // Taller height for these
            case 'date':
            case 'event':
            default:
                return 'h-[420px]'; // Default height
        }
    }
}
