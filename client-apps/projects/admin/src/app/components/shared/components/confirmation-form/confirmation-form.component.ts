import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApprovalRequestComponent } from './components/approval-request/approval-request.component';
import { IdentityConfirmationComponent } from './components/identity-confirmation/identity-confirmation.component';
import { SchedulingComponent } from './components/scheduling/scheduling.component';
import { TrainingReccomendationComponent } from './components/training-reccomendation/training-reccomendation.component';
import { TriggerComponent } from './components/trigger/trigger.component';
import { TaskAndTrainingConfirmationService, CreateTaskAndTrainingConfirmationDto, TaskAndTrainingConfirmationEntity } from '../../../../services/task-and-training-confirmation.service';
import { TaskCreationService } from '../../../../services/task-creation.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-confirmation-form',
    imports: [
        SchedulingComponent,
        CommonModule,
        FormsModule,
        TriggerComponent,
        IdentityConfirmationComponent,
        ApprovalRequestComponent,
        TrainingReccomendationComponent,
    ],
    templateUrl: './confirmation-form.component.html',
    styleUrl: './confirmation-form.component.css',
})
export class ConfirmationFormComponent implements OnInit, OnDestroy {
    confirmIdentity = false;
    isTrainingForm = false;

    // Form data
    schedulingData: any = null;
    triggerData: any = null;
    trainingRecommendationData: string[] = [];
    approvalRequestData: string[] = [];

    // Task/Procedure context
    taskId: number | null = null;
    procedureId: string | null = null;
    entityTypeId: number = 2; // 2 for task templates

    // State management
    loading = false;
    existingConfirmation: TaskAndTrainingConfirmationEntity | null = null;
    lastAutoSavedData: any = null;

    private subscription = new Subscription();

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private taskAndTrainingConfirmationService: TaskAndTrainingConfirmationService,
        private taskCreationService: TaskCreationService
    ) {
        this.isTrainingForm = this.router.url.includes('/training-form');
    }

    ngOnInit() {
        this.loadContextData();
        this.loadExistingConfirmation();

        // Register this component with the task creation service
        this.taskCreationService.setConfirmationFormComponent(this);
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    // Load task/procedure context from URL and service
    private loadContextData() {
        // Get task ID from task creation service
        this.subscription.add(
            this.taskCreationService.createdTaskId$.subscribe(taskId => {
                if (taskId) {
                    this.taskId = taskId;
                    console.log('Task ID loaded for confirmation form:', this.taskId);
                    this.loadExistingConfirmation();
                }
            })
        );

        // Get procedure ID from route params
        this.subscription.add(
            this.route.queryParams.subscribe(params => {
                this.procedureId = params['procedureId'] || null;
                console.log('Procedure ID loaded for confirmation form:', this.procedureId);
            })
        );
    }

    // Load existing confirmation if available
    private loadExistingConfirmation() {
        if (!this.taskId) return;

        this.loading = true;
        this.taskAndTrainingConfirmationService
            .findByEntity(this.entityTypeId, this.taskId)
            .subscribe({
                next: (confirmation) => {
                    this.existingConfirmation = confirmation;
                    console.log('Existing confirmation loaded:', confirmation);

                    // Populate form with existing data
                    this.populateFormWithExistingData(confirmation);
                    this.loading = false;
                },
                error: (error) => {
                    console.log('No existing confirmation found for task:', this.taskId);
                    this.loading = false;
                }
            });
    }

    // Populate form with existing confirmation data
    private populateFormWithExistingData(confirmation: TaskAndTrainingConfirmationEntity) {
        console.log('Populating form with existing data:', confirmation);

        // Map scheduling data
        if (confirmation.scheduling) {
            this.schedulingData = confirmation.scheduling;
            console.log('Scheduling data mapped:', this.schedulingData);
        }

        // Map trigger data
        if (confirmation.triggers) {
            this.triggerData = confirmation.triggers;
            console.log('Trigger data mapped:', this.triggerData);
        }

        // Map training recommendation data (convert to string array if needed)
        if (confirmation.trainingRecommendation && Array.isArray(confirmation.trainingRecommendation)) {
            this.trainingRecommendationData = confirmation.trainingRecommendation;
            console.log('Training recommendation data mapped:', this.trainingRecommendationData);
        }

        // Map approval request data (convert to string array if needed)
        if (confirmation.approvalRequest && Array.isArray(confirmation.approvalRequest)) {
            this.approvalRequestData = confirmation.approvalRequest;
            console.log('Approval request data mapped:', this.approvalRequestData);
        }

        // Map identity confirmation
        if (typeof confirmation.identityConfirmation === 'boolean') {
            this.confirmIdentity = confirmation.identityConfirmation;
            console.log('Identity confirmation mapped:', this.confirmIdentity);
        }

        // Set last auto-saved data to show success message for loaded data
        this.lastAutoSavedData = {
            scheduling: this.schedulingData,
            triggers: this.triggerData,
            trainingRecommendation: this.trainingRecommendationData,
            approvalRequest: this.approvalRequestData,
            identityConfirmation: this.confirmIdentity
        };

        console.log('Form populated with existing data. Current form state:', {
            schedulingData: this.schedulingData,
            triggerData: this.triggerData,
            trainingRecommendationData: this.trainingRecommendationData,
            approvalRequestData: this.approvalRequestData,
            confirmIdentity: this.confirmIdentity
        });
    }

    // Handle scheduling data changes
    handleScheduling(schedule: any) {
        console.log('Updated scheduling:', schedule);
        this.schedulingData = schedule;
    }

    // Handle trigger data changes
    onTriggerChange(data: any) {
        console.log('Trigger form updated:', data);
        this.triggerData = data;

        // Extract user IDs from trigger data and combine with approval request data
        const triggerUserIds: string[] = [];

        // Add team IDs
        if (data.selectedTeamIds && Array.isArray(data.selectedTeamIds)) {
            triggerUserIds.push(...data.selectedTeamIds);
        }

        // Add collaborator IDs
        if (data.selectedCollaboratorIds && Array.isArray(data.selectedCollaboratorIds)) {
            triggerUserIds.push(...data.selectedCollaboratorIds);
        }

        // Combine with existing approval request data
        this.approvalRequestData = [...new Set([...this.approvalRequestData, ...triggerUserIds])];
        console.log('Combined approval request data:', this.approvalRequestData);
    }

    // Handle training recommendation data changes
    onTrainingRecommendationChange(data: string[]) {
        console.log('Training recommendation updated:', data);
        this.trainingRecommendationData = data;
    }

    // Handle approval request data changes
    onApprovalRequestChange(data: string[]) {
        console.log('Approval request updated:', data);
        this.approvalRequestData = data;
    }

    // Handle identity confirmation changes
    onIdentityConfirmationChange(value: boolean) {
        console.log('Identity confirmation updated:', value);
        this.confirmIdentity = value;
    }

    // Check if form data has changed since last save
    private hasDataChanged(): boolean {
        if (!this.lastAutoSavedData) return true;

        const currentData = {
            scheduling: this.schedulingData,
            triggers: this.triggerData,
            trainingRecommendation: this.trainingRecommendationData,
            approvalRequest: this.approvalRequestData,
            identityConfirmation: this.confirmIdentity
        };

        const hasChanged = JSON.stringify(currentData) !== JSON.stringify(this.lastAutoSavedData);
        console.log('Data changed check:', hasChanged);
        console.log('Current data:', currentData);
        console.log('Last saved data:', this.lastAutoSavedData);

        return hasChanged;
    }

    // Save confirmation data (called from footer buttons)
    saveConfirmation(): Promise<boolean> {
        return new Promise((resolve) => {
            if (!this.taskId) {
                console.error('No task ID available for saving confirmation');
                resolve(false);
                return;
            }

            // Check if data has actually changed
            if (!this.hasDataChanged()) {
                console.log('No data changes detected, skipping save');
                resolve(true);
                return;
            }

            const confirmationData: CreateTaskAndTrainingConfirmationDto = {
                scheduling: this.schedulingData,
                triggers: this.triggerData,
                trainingRecommendation: this.trainingRecommendationData,
                approvalRequest: this.approvalRequestData,
                identityConfirmation: this.confirmIdentity
            };

            console.log('=== SAVING CONFIRMATION DATA ===');
            console.log('Task ID:', this.taskId);
            console.log('Entity Type ID:', this.entityTypeId);
            console.log('Data to save:', confirmationData);
            console.log('Existing confirmation:', this.existingConfirmation);

            this.loading = true;

            if (this.existingConfirmation) {
                // Update existing confirmation
                console.log('Updating existing confirmation with ID:', this.existingConfirmation.id);
                this.taskAndTrainingConfirmationService
                    .update(this.existingConfirmation.id, confirmationData)
                    .subscribe({
                        next: (updatedConfirmation) => {
                            console.log('=== CONFIRMATION UPDATED SUCCESSFULLY ===');
                            console.log('Updated confirmation:', updatedConfirmation);
                            this.existingConfirmation = updatedConfirmation;
                            this.lastAutoSavedData = { ...confirmationData };
                            this.loading = false;
                            resolve(true);
                        },
                        error: (error) => {
                            console.error('=== ERROR UPDATING CONFIRMATION ===');
                            console.error('Error:', error);
                            this.loading = false;
                            resolve(false);
                        },
                    });
            } else {
                // Create new confirmation
                console.log('Creating new confirmation for task:', this.taskId);
                this.taskAndTrainingConfirmationService
                    .create(confirmationData, this.entityTypeId, this.taskId)
                    .subscribe({
                        next: (newConfirmation) => {
                            console.log('=== CONFIRMATION CREATED SUCCESSFULLY ===');
                            console.log('New confirmation:', newConfirmation);
                            this.existingConfirmation = newConfirmation;
                            this.lastAutoSavedData = { ...confirmationData };
                            this.loading = false;
                            resolve(true);
                        },
                        error: (error) => {
                            console.error('=== ERROR CREATING CONFIRMATION ===');
                            console.error('Error:', error);
                            this.loading = false;
                            resolve(false);
                        },
                    });
            }
        });
    }

    // Check if form is valid
    isFormValid(): boolean {
        return !!(
            this.schedulingData &&
            this.triggerData &&
            this.trainingRecommendationData.length > 0 &&
            this.approvalRequestData.length > 0
        );
    }

    // Get form data for external access
    getFormData(): CreateTaskAndTrainingConfirmationDto {
        return {
            scheduling: this.schedulingData,
            triggers: this.triggerData,
            trainingRecommendation: this.trainingRecommendationData,
            approvalRequest: this.approvalRequestData,
            identityConfirmation: this.confirmIdentity
        };
    }
}
