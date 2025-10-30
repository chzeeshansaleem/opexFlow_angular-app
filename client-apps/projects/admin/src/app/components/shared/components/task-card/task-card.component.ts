import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { TaskTemplateService } from '../../../../services/task-template.service';
import { TaskCountService } from '../../../../services/task-count.service';

// Flexible interface that can handle both TaskTemplate and mock data
interface TaskCardData {
    id: number;
    titleText?: string;
    descriptionText?: string;
    label?: string;
    title?: string;
    status?: string;
    lastUpdated?: string;
    updatedAt?: string;
    createdAt?: string;
    procedureId?: number;
}

@Component({
    selector: 'app-task-card',
    standalone: true,
    imports: [CommonModule, StatusBadgeComponent],
    templateUrl: './task-card.component.html',
    styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
    @Input() taskCards: TaskCardData[] = [];
    @Input() activeMenuId: number | null = null;
    @Input() menuOptions: string[] = [];
    @Input() toggleMenu!: (taskId: number) => void;
    @Input() procedureId: string = '';
    @Output() taskDeleted = new EventEmitter<number>();

    constructor(
        private taskTemplateService: TaskTemplateService,
        private taskCountService: TaskCountService,
        private router: Router
    ) {}

    // Get task title (use titleText if available, fallback to title, then label)
    getTaskTitle(task: TaskCardData): string {
        return task.titleText || task.title || task.label || 'Untitled Task';
    }

    // Get task description
    getTaskDescription(task: TaskCardData): string {
        return task.descriptionText || 'No description available';
    }

    // Get last updated date
    getLastUpdated(task: TaskCardData): string {
        const dateString = task.updatedAt || task.lastUpdated;
        return dateString || 'Unknown';
    }

    // Get status for status badge
    getStatusForBadge(task: TaskCardData): string {
        const status = task.label || task.status || '';

        // Map the status values to match the StatusBadgeComponent expectations
        switch (status) {
            case 'draft':
                return 'In draft';
            case 'templateEditInProgress':
                return 'Pending Approval';
            case 'active':
                return 'Live';
            case 'published':
                return 'Live';
            case 'archived':
                return 'Paused';
            default:
                return status || 'Unknown';
        }
    }

    // Handle task card click - navigate to edit mode
    onTaskCardClick(task: TaskCardData) {
        const taskProcedureId = task.procedureId || this.procedureId;
        if (taskProcedureId) {
            this.router.navigate(['/task-form'], {
                queryParams: {
                    procedureId: taskProcedureId,
                    taskId: task.id
                }
            });
        }
    }

    // Handle menu option click
    onMenuOptionClick(option: string, task: TaskCardData) {
        if (option === 'Delete') {
            this.deleteTask(task);
        } else if (option === 'Edit') {
            this.editTask(task);
        }
        // Close the menu after action
        this.toggleMenu(task.id);
    }

    // Edit task
    private editTask(task: TaskCardData) {
        const taskProcedureId = task.procedureId || this.procedureId;
        if (taskProcedureId) {
            this.router.navigate(['/task-form'], {
                queryParams: {
                    procedureId: taskProcedureId,
                    taskId: task.id
                }
            });
        }
    }

    // Delete task
    private deleteTask(task: TaskCardData) {
        this.taskTemplateService.remove(task.id).subscribe({
            next: () => {
                console.log('Task deleted successfully:', task.id);

                // Notify task count service to decrement count
                const taskProcedureId = task.procedureId || this.procedureId;
                if (taskProcedureId) {
                    this.taskCountService.decrementTaskCount(taskProcedureId.toString());
                }

                // Emit event to parent component to remove task from list
                this.taskDeleted.emit(task.id);
            },
            error: (error) => {
                console.error('Error deleting task:', error);
            }
        });
    }
}
