import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { TaskStep } from '../../../core/enum/task-steps.enum';
import { FormCreationNavigationComponent } from '../../shared/components/form-creation-navigation/form-creation-navigation.component';
import { FormFooterButtonsComponent } from '../../shared/components/form-footer-buttons/form-footer-buttons.component';
import { TaskCreationService } from '../../../services/task-creation.service';
import { TaskTemplateService, TaskTemplate } from '../../../services/task-template.service';
import { ProcedureService, Procedure } from '../../../services/procedure.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-create-task',
    standalone: true,
    templateUrl: './create-task.component.html',
    styleUrls: ['./create-task.component.css'],
    imports: [
        CommonModule,
        FormsModule,
        FormCreationNavigationComponent,
        FormFooterButtonsComponent,
        RouterOutlet,
    ],
})
export class CreateTaskComponent implements OnInit, OnDestroy {
    currentStep = TaskStep.Information;
    procedureId: string = '';
    taskId: string = '';
    procedureName: string = '';
    isEditMode = false;
    currentTask: TaskTemplate | null = null;
    private subscription = new Subscription();

    stepLabels: { [key: number]: string } = {
        [TaskStep.Information]: 'Information',
        [TaskStep.Prerequisite]: 'Prerequisite',
        [TaskStep.Content]: 'Content',
        [TaskStep.Confirmation]: 'Confirmation',
    };

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private taskCreationService: TaskCreationService,
        private taskTemplateService: TaskTemplateService,
        private procedureService: ProcedureService
    ) {}

    ngOnInit() {
        // Get procedure ID and task ID from query parameters
        this.subscription.add(
            this.route.queryParams.subscribe(params => {
                this.procedureId = params['procedureId'] || '';
                this.taskId = params['taskId'] || '';

                if (this.procedureId) {
                    this.taskCreationService.setProcedureId(this.procedureId);
                    this.loadProcedureDetails();

                    // If we have a task ID, we're in edit mode
                    if (this.taskId) {
                        this.isEditMode = true;
                        this.loadTaskForEditing();
                    }
                }
            })
        );

        this.subscription.add(
            this.route.firstChild?.url.subscribe((segments) => {
                const path = segments[0]?.path;
                this.currentStep = this.getStepFromPath(path);
            })
        );
    }

    private loadProcedureDetails() {
        if (this.procedureId) {
            this.subscription.add(
                this.procedureService.getProcedure(this.procedureId).subscribe({
                    next: (procedure: Procedure) => {
                        this.procedureName = procedure.label || 'Untitled Procedure';
                    },
                    error: (err) => {
                        console.warn('Could not load procedure details:', err);
                        this.procedureName = 'Unknown Procedure';
                    }
                })
            );
        }
    }

    private loadTaskForEditing() {
        if (this.taskId) {
            this.subscription.add(
                this.taskTemplateService.findOne(parseInt(this.taskId), true).subscribe({
                    next: (task: TaskTemplate) => {
                        this.currentTask = task;
                        this.taskCreationService.setCurrentTask(task);
                        // Set the task ID in the service for update operations
                        this.taskCreationService.setCreatedTaskId(task.id);
                        console.log('Task loaded for editing:', task);
                    },
                    error: (error) => {
                        console.error('Error loading task for editing:', error);
                    }
                })
            );
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
        this.taskCreationService.clearAll();
    }

    goBackToProcedure() {
        if (this.procedureId) {
            this.router.navigate(['/procedure', this.procedureId, 'tasks']);
        } else {
            this.router.navigate(['/home']);
        }
    }

    // These methods are now just for backward compatibility
    // The actual API calls are handled in the footer buttons component
    saveDraft() {
        console.log('Save draft clicked - handled by footer buttons');
    }

    continue() {
        console.log('Continue clicked - handled by footer buttons');
    }

    onStepChanged(step: number) {
        this.currentStep = step;
        this.updateUrlWithProcedureId();
    }

    onPreviewClicked() {
        console.log('Preview clicked');
    }

    // Get current step path for footer buttons
    getCurrentStepPath(): string {
        const currentPath = this.router.url;
        if (currentPath.includes('/confirmation')) return 'confirmation';
        if (currentPath.includes('/content')) return 'content';
        if (currentPath.includes('/prerequisite')) return 'prerequisite';
        if (currentPath.includes('/information')) return 'information';
        return 'information';
    }

    getStepFromPath(path: string): number {
        switch (path) {
            case 'information':
                return TaskStep.Information;
            case 'prerequisite':
                return TaskStep.Prerequisite;
            case 'content':
                return TaskStep.Content;
            case 'confirmation':
                return TaskStep.Confirmation;
            default:
                return TaskStep.Information;
        }
    }

    private navigateToStep(step: number) {
        let route: string;
        switch (step) {
            case TaskStep.Information:
                route = 'information';
                break;
            case TaskStep.Prerequisite:
                route = 'prerequisite';
                break;
            case TaskStep.Content:
                route = 'content';
                break;
            case TaskStep.Confirmation:
                route = 'confirmation';
                break;
            default:
                route = 'information';
        }

        // Maintain procedure ID and task ID in URL when navigating between steps
        const queryParams: any = {};
        if (this.procedureId) queryParams.procedureId = this.procedureId;
        if (this.taskId) queryParams.taskId = this.taskId;

        this.router.navigate([`/task-form/${route}`], { queryParams });
    }

    private updateUrlWithProcedureId() {
        // Update current URL to maintain procedure ID and task ID
        const queryParams: any = {};
        if (this.procedureId) queryParams.procedureId = this.procedureId;
        if (this.taskId) queryParams.taskId = this.taskId;

        this.router.navigate([], {
            queryParams,
            queryParamsHandling: 'merge',
            replaceUrl: true
        });
    }
}
