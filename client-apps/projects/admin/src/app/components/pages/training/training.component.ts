import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskCardComponent } from '../../shared/components/task-card/task-card.component';
import {
    TASK_CARDS,
    MEMBERS,
    PERCENTAGE_COLUMNS,
    ORIGINAL_TASK_ROWS,
} from '../../../utils/constants';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'app-training',
    standalone: true,
    imports: [CommonModule, TaskCardComponent, FormsModule],
    templateUrl: './training.component.html',
    styleUrl: './training.component.css',
})
export class TrainingComponent {
    constructor(private router: Router) {}

    navigateToTrainingForm() {
        this.router.navigate(['/training-form']);
    }
    searchText: string = '';

    taskCards = TASK_CARDS;
    members = MEMBERS;
    percentageColumns = PERCENTAGE_COLUMNS;
    originalTaskRows = ORIGINAL_TASK_ROWS;

    taskRows = [...this.originalTaskRows];

    activeMenuId: number | null = null;
    activeFilterKey: string | null = null;

    menuOptions = ['Edit', 'Resume', 'Duplicate', 'Move', 'Delete'];

    toggleMenu(taskId: number) {
        this.activeMenuId = this.activeMenuId === taskId ? null : taskId;
    }

    toggleDropdown(key: string) {
        this.activeFilterKey = this.activeFilterKey === key ? null : key;
    }

    applyFilter(key: string, selected: number) {
        const column = this.percentageColumns.find((c) => c.key === key);
        if (column) {
            column.selected = selected;
        }
        this.activeFilterKey = null;
        this.filterTaskRows();
    }

    filterTaskRows() {
        this.taskRows = this.originalTaskRows.filter((row) =>
            this.percentageColumns.every(
                (col) => row[col.key as keyof typeof row] === col.selected
            )
        );
    }

    getStatusIcon(status: string): string {
        switch (status) {
            case 'complete':
                return '✔';
            case 'cancelled':
                return '✖';
            case 'pending':
                return '−';
            default:
                return '';
        }
    }

    statusIconClass(status: string): string {
        const base =
            'w-8 h-8 rounded-full flex items-center justify-center mx-auto';
        switch (status) {
            case 'complete':
                return `${base} bg-green-500 text-white`;
            case 'cancelled':
                return `${base} bg-red-500 text-white`;
            case 'pending':
                return `${base} bg-yellow-400 text-white`;
            default:
                return `${base} bg-gray-300`;
        }
    }

    statusClasses(status: string): string {
        switch (status) {
            case 'In draft':
                return 'bg-white text-orange-300 border border-orange-300 hover:bg-orange-300 hover:text-white';
            case 'Pending Approval':
                return 'bg-white text-yellow-300 border border-yellow-300 hover:bg-yellow-300 hover:text-white';
            case 'Paused':
                return 'bg-gray-200 text-link-muted border border-ui-grey hover:text-white';
            case 'Live':
                return 'bg-white text-green-300 border border-green-300 hover:bg-green-300 hover:text-white';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    }

    get filteredTaskRows() {
        if (!this.searchText.trim()) {
            return this.originalTaskRows;
        }

        return this.originalTaskRows.filter((row) =>
            row.name.toLowerCase().includes(this.searchText.toLowerCase())
        );
    }
}
