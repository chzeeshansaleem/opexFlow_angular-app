import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { TaskTemplateService, CreateTaskTemplateDto, UpdateTaskTemplateDto } from '../../../../services/task-template.service';
import { TaskCreationService } from '../../../../services/task-creation.service';
import { TaskCountService } from '../../../../services/task-count.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-form-footer-buttons',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './form-footer-buttons.component.html',
    styleUrl: './form-footer-buttons.component.css',
})
export class FormFooterButtonsComponent implements OnInit, OnDestroy {
    @Input() saveLabel: string = 'Save';
    @Input() continueLabel: string = 'Continue';
    @Input() isTaskForm = false;
    @Input() currentStep: string = '';
    @Output() save = new EventEmitter<void>();
    @Output() continue = new EventEmitter<void>();

    private subscription = new Subscription();
    procedureId: string = '';
    formData: any = null;

    constructor(
        private router: Router,
        private taskTemplateService: TaskTemplateService,
        private taskCreationService: TaskCreationService,
        private taskCountService: TaskCountService
    ) {}

    ngOnInit() {
        if (this.isTaskForm) {
            this.subscription.add(
                this.taskCreationService.procedureId$.subscribe(procedureId => {
                    this.procedureId = procedureId;
                })
            );

            this.subscription.add(
                this.taskCreationService.formData$.subscribe(formData => {
                    this.formData = formData;
                })
            );
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    onSave() {
        if (this.isTaskForm) {
            // If we're on the confirmation step, save the confirmation form first
            if (this.currentStep === 'confirmation' && this.taskCreationService.confirmationFormComponent) {
                console.log('Saving confirmation form before saving draft...');
                this.taskCreationService.confirmationFormComponent.saveConfirmation().then((success: boolean) => {
                    if (success) {
                        console.log('Confirmation saved successfully, saving draft...');
                        this.createTask('draft');
                    } else {
                        console.error('Failed to save confirmation, cannot save draft');
                        // You might want to show an error message to the user here
                    }
                });
            } else {
                // Normal task creation flow
                this.createTask('draft');
            }
        } else {
            this.save.emit();
        }
    }

    onContinue() {
        if (this.isTaskForm) {
            // If we're on the confirmation step, save the confirmation form first
            if (this.currentStep === 'confirmation' && this.taskCreationService.confirmationFormComponent) {
                console.log('Saving confirmation form before continuing...');
                this.taskCreationService.confirmationFormComponent.saveConfirmation().then((success: boolean) => {
                    if (success) {
                        console.log('Confirmation saved successfully, continuing...');
                        this.createTask('templateEditInProgress');
                    } else {
                        console.error('Failed to save confirmation, cannot continue');
                        // You might want to show an error message to the user here
                    }
                });
            } else {
                // Normal task creation flow
                this.createTask('templateEditInProgress');
            }
        } else {
            this.continue.emit();
        }
    }

    private createTask(status: string) {
        console.log('createTask called with status:', status);
        console.log('Current procedureId:', this.procedureId);
        console.log('Current formData:', this.formData);

        if (!this.procedureId || !this.formData) {
            console.error('Missing procedure ID or form data');
            console.error('procedureId:', this.procedureId);
            console.error('formData:', this.formData);
            return;
        }

        // Check if we're in edit mode (taskId exists)
        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        const isEditMode = !!currentTaskId;

        if (isEditMode) {
            // Update existing task
            this.updateExistingTask(status);
        } else {
            // Create new task
            this.createNewTask(status);
        }
    }

    private createNewTask(status: string) {
        console.log('Creating new task with status:', status);

        const taskData: CreateTaskTemplateDto = {
            ...this.formData,
            procedureId: parseInt(this.procedureId),
            label: status, // Save status in label column
            status: status, // Also add status field with same value
            flow: {
                steps: ["review", "approval"],
                order: "sequential"
            }
        };

        console.log('Sending new task data to API:', taskData);

        this.taskTemplateService.create(taskData).subscribe({
            next: (createdTask) => {
                console.log(`New task created with ${status} status:`, createdTask);

                // Notify task count service to increment count
                this.taskCountService.incrementTaskCount(this.procedureId);

                if (status === 'draft') {
                    // Navigate back to procedure tasks for draft
                    this.router.navigate(['/procedure', this.procedureId, 'tasks']);
                } else if (status === 'templateEditInProgress') {
                    // Store the created task ID for next steps
                    this.taskCreationService.setCreatedTaskId(createdTask.id);
                    // Navigate to next step (prerequisite) with procedure ID maintained
                    this.router.navigate(['/task-form/prerequisite'], {
                        queryParams: { procedureId: this.procedureId, taskId: createdTask.id }
                    });
                }
            },
            error: (error) => {
                console.error(`Error creating new task with ${status} status:`, error);
                // Handle error (show notification, etc.)
            }
        });
    }

    private updateExistingTask(status: string) {
        console.log('Updating existing task with status:', status);

        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        if (!currentTaskId) {
            console.error('No task ID found for update');
            return;
        }

        const updateData: UpdateTaskTemplateDto = {
            ...this.formData,
            label: status, // Save status in label column
            status: status, // Also add status field with same value
            flow: {
                steps: ["review", "approval"],
                order: "sequential"
            }
        };

        console.log('Sending update data to API:', updateData);

        this.taskTemplateService.update(currentTaskId, updateData).subscribe({
            next: (updatedTask) => {
                console.log(`Task updated with ${status} status:`, updatedTask);

                // Refresh task count to ensure accuracy
                this.taskCountService.refreshTaskCount(this.procedureId);

                if (status === 'draft') {
                    // Navigate back to procedure tasks for draft
                    this.router.navigate(['/procedure', this.procedureId, 'tasks']);
                } else if (status === 'templateEditInProgress') {
                    // Navigate to next step (prerequisite) with procedure ID maintained
                    this.router.navigate(['/task-form/prerequisite'], {
                        queryParams: { procedureId: this.procedureId, taskId: currentTaskId }
                    });
                }
            },
            error: (error) => {
                console.error(`Error updating task with ${status} status:`, error);
                // Handle error (show notification, etc.)
            }
        });
    }

    // Navigate to next step while maintaining procedure ID and task ID
    navigateToNextStep(currentStep: string) {
        let nextStep = '';

        switch (currentStep) {
            case 'information':
                nextStep = 'prerequisite';
                break;
            case 'prerequisite':
                nextStep = 'content';
                break;
            case 'content':
                nextStep = 'confirmation';
                break;
            default:
                nextStep = 'information';
        }

        // Maintain procedure ID and task ID in URL
        const queryParams: any = {};
        if (this.procedureId) queryParams.procedureId = this.procedureId;

        // Get current task ID if available
        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        if (currentTaskId) queryParams.taskId = currentTaskId;

        this.router.navigate([`/task-form/${nextStep}`], { queryParams });
    }
}
