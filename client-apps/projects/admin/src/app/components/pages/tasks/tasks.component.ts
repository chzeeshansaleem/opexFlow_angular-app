// tasks.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskCardComponent } from '../../shared/components/task-card/task-card.component';
import { MEMBERS, TASK_ROWS } from '../../../utils/constants';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProcedureDataService } from '../../../services/procedure-data.service';
import { TaskTemplateService, TaskTemplate } from '../../../services/task-template.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-tasks',
    standalone: true,
    imports: [CommonModule, TaskCardComponent, FormsModule],
    templateUrl: './tasks.component.html',
    styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit, OnDestroy {
    procedureId: string = '';
    taskCards: TaskTemplate[] = [];
    loading = false;
    private subscription = new Subscription();

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private procedureDataService: ProcedureDataService,
        private taskTemplateService: TaskTemplateService
    ) {}

    ngOnInit() {
        // Get procedure ID from the procedure data service
        this.subscription.add(
            this.procedureDataService.currentProcedure$.subscribe(procedure => {
                this.procedureId = procedure?.id || '';
                if (this.procedureId) {
                    this.loadTasksForProcedure();
                }
            })
        );

        // Also try to get procedure ID from route params as fallback
        this.subscription.add(
            this.route.parent?.params.subscribe(params => {
                const routeProcedureId = params['id'];
                if (routeProcedureId && routeProcedureId !== 'create' && !this.procedureId) {
                    this.procedureId = routeProcedureId;
                    this.loadTasksForProcedure();
                }
            })
        );
    }

    private loadTasksForProcedure() {
        if (!this.procedureId) return;

        this.loading = true;
        this.subscription.add(
            this.taskTemplateService.findByProcedureId(parseInt(this.procedureId)).subscribe({
                next: (tasks) => {
                    console.log('Tasks loaded for procedure:', this.procedureId, tasks);
                    this.taskCards = tasks;
                    this.loading = false;
                },
                error: (error) => {
                    console.error('Error loading tasks for procedure:', error);
                    this.taskCards = [];
                    this.loading = false;
                }
            })
        );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    navigateToTaskForm() {
        if (this.procedureId) {
            // Navigate to create task form with procedure ID
            this.router.navigate(['/task-form'], {
                queryParams: { procedureId: this.procedureId }
            });
        } else {
            // Fallback to regular task form if no procedure ID
            this.router.navigate(['/task-form']);
        }
    }

    searchText: string = '';
    taskRows = TASK_ROWS;
    members = MEMBERS;
    extraCount = 8;

    menuOptions = ['Edit', 'Resume', 'Duplicate', 'Move', 'Delete'];
    activeMenuId: number | null = null;

    toggleMenu(taskId: number) {
        this.activeMenuId = this.activeMenuId === taskId ? null : taskId;
    }

    // Handle task deletion
    onTaskDeleted(taskId: number) {
        console.log('Task deleted, removing from list:', taskId);
        // Remove the deleted task from the taskCards array
        this.taskCards = this.taskCards.filter(task => task.id !== taskId);
    }

    // Format date for display
    formatDate(dateString: string): string {
        if (!dateString) return 'Unknown';

        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return 'Invalid date';

            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        } catch (error) {
            return 'Invalid date';
        }
    }

    get filteredTaskRows() {
        if (!this.searchText.trim()) {
            return this.taskRows;
        }

        return this.taskRows.filter((row) =>
            row.title.toLowerCase().includes(this.searchText.toLowerCase())
        );
    }
}
