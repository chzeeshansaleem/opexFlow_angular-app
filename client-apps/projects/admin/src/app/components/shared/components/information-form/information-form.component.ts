import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TagsComponent } from '../tags/tags.component';
import { CollaboratorsComponent } from '../collaborators/collaborators.component';
import { TeamsComponent } from '../teams/teams.component';
import { UploadGuideComponent } from '../upload-guide/upload-guide.component';
import { FilesPreviewComponent } from '../files-preview/files-preview.component';
import { TaskCreationService } from '../../../../services/task-creation.service';
import { TaskTemplateService, CreateTaskTemplateDto } from '../../../../services/task-template.service';
import { ProcedureTaskTagsService } from '../../../../services/procedure-task-tags.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-information-form',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TagsComponent,
        CollaboratorsComponent,
        TeamsComponent,
        UploadGuideComponent,
        FilesPreviewComponent,
    ],
    templateUrl: './information-form.component.html',
    styleUrls: ['./information-form.component.css'],
})
export class InformationFormComponent implements OnInit, OnDestroy {
    taskForm: FormGroup;
    procedureId: string = '';
    procedureName: string = '';
    isEditMode = false;
    private subscription = new Subscription();
    private autoSaveTimeout: any;
    private lastAutoSavedData: any = null;

    // Tags related properties
    selectedTagIds: number[] = [];
    private isSavingTags = false; // Flag to prevent duplicate tag saves
    @ViewChild(TagsComponent) tagsComponent!: TagsComponent;
    @ViewChild('collaboratorsComponent') collaboratorsComponent!: any; // Reference to collaborators component

    uploadedFiles: File[] = [];

    constructor(
        public taskCreationService: TaskCreationService,
        private taskTemplateService: TaskTemplateService,
        private procedureTaskTagsService: ProcedureTaskTagsService,
        private router: Router,
        private formBuilder: FormBuilder
    ) {
        this.taskForm = this.formBuilder.group({
            titleText: ['', [Validators.required, Validators.maxLength(255)]],
            descriptionText: ['', [Validators.maxLength(1000)]]
        });
    }

    ngOnInit() {
        // Get procedure context from the task creation service
        this.subscription.add(
            this.taskCreationService.procedureId$.subscribe(procedureId => {
                this.procedureId = procedureId;
                // You can also fetch procedure name here if needed

                // Check if there's an existing draft task for this procedure
                if (procedureId) {
                    this.checkForExistingDraft();
                }
            })
        );

        // Subscribe to current task changes for edit mode
        this.subscription.add(
            this.taskCreationService.currentTask$.subscribe(task => {
                if (task) {
                    // Populate form with existing task data
                    this.populateFormWithTask(task);
                    this.isEditMode = true;

                    // Set the last auto-saved data to show success message
                    this.lastAutoSavedData = {
                        titleText: task.titleText || task.label || '',
                        descriptionText: task.descriptionText || ''
                    };
                } else {
                    this.isEditMode = false;
                }
            })
        );

        // Subscribe to created task ID changes to refresh tags
        this.subscription.add(
            this.taskCreationService.createdTaskId$.subscribe(taskId => {
                if (taskId) {
                    console.log('Task ID changed, refreshing tags for task:', taskId);
                    this.refreshTagsIfTaskIdAvailable();
                }
            })
        );

        // Subscribe to form value changes and save to service
        this.subscription.add(
            this.taskForm.valueChanges.subscribe(formValues => {
                console.log('Form values changed:', formValues);
                console.log('Form valid:', this.taskForm.valid);
                // Save form data regardless of validation for debugging
                this.taskCreationService.setFormData(formValues);

                // Clear last auto-saved data when user starts typing to hide success message
                if (this.lastAutoSavedData) {
                    const currentData = { titleText: formValues.titleText, descriptionText: formValues.descriptionText };
                    if (JSON.stringify(currentData) !== JSON.stringify(this.lastAutoSavedData)) {
                        this.lastAutoSavedData = null;
                    }
                }
            })
        );
    }

    private populateFormWithTask(task: any) {
        if (task) {
            this.taskForm.patchValue({
                titleText: task.titleText || task.label || '',
                descriptionText: task.descriptionText || ''
            });
            console.log('Form populated with task data:', task);

            // Load tags for the existing task
            if (task.id) {
                this.loadTaskTags(task.id);
            }
        }
    }

    // Handle title field blur event for auto-save
    onTitleBlur() {
        const titleValue = this.taskForm.get('titleText')?.value;
        const descriptionValue = this.taskForm.get('descriptionText')?.value;

        console.log('Title field blur event triggered');
        console.log('Title value:', titleValue);
        console.log('Description value:', descriptionValue);
        console.log('Procedure ID:', this.procedureId);

        // Only auto-save if we have a title and procedure ID
        if (titleValue && titleValue.trim() && this.procedureId) {
            console.log('Conditions met for auto-save, starting debounced save...');
            // Debounce the auto-save to avoid too many API calls
            if (this.autoSaveTimeout) {
                clearTimeout(this.autoSaveTimeout);
            }

            this.autoSaveTimeout = setTimeout(() => {
                this.autoSaveAsDraft(titleValue.trim(), descriptionValue || '');
            }, 500); // 500ms delay
        } else {
            console.log('Auto-save conditions not met:', {
                hasTitle: !!titleValue,
                titleTrimmed: titleValue?.trim(),
                hasProcedureId: !!this.procedureId
            });
        }
    }

    // Handle description field blur event for auto-save
    onDescriptionBlur() {
        const titleValue = this.taskForm.get('titleText')?.value;
        const descriptionValue = this.taskForm.get('descriptionText')?.value;

        console.log('Description field blur event triggered');
        console.log('Title value:', titleValue);
        console.log('Description value:', descriptionValue);
        console.log('Procedure ID:', this.procedureId);

        // Only auto-save if we have a title and procedure ID
        if (titleValue && titleValue.trim() && this.procedureId) {
            console.log('Conditions met for auto-save from description field, starting debounced save...');
            // Debounce the auto-save to avoid too many API calls
            if (this.autoSaveTimeout) {
                clearTimeout(this.autoSaveTimeout);
            }

            this.autoSaveTimeout = setTimeout(() => {
                this.autoSaveAsDraft(titleValue.trim(), descriptionValue || '');
            }, 500); // 500ms delay
        } else {
            console.log('Auto-save conditions not met from description field:', {
                hasTitle: !!titleValue,
                titleTrimmed: titleValue?.trim(),
                hasProcedureId: !!this.procedureId
            });
        }
    }

    // Auto-save task as draft
    private autoSaveAsDraft(title: string, description: string) {
        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        const formData = { titleText: title, descriptionText: description };

        // Check if data has changed since last auto-save
        if (JSON.stringify(formData) === JSON.stringify(this.lastAutoSavedData)) {
            return; // No changes, skip auto-save
        }

        // Check if already auto-saving
        if (this.taskCreationService.getAutoSaving()) {
            return; // Already auto-saving, skip
        }

        console.log('Auto-saving task as draft...');

        // Set auto-saving state
        this.taskCreationService.setAutoSaving(true);

        if (currentTaskId && this.isEditMode) {
            // Update existing task
            this.updateTaskAsDraft(currentTaskId, formData);
        } else {
            // Create new task
            this.createTaskAsDraft(formData);
        }
    }

    // Create new task as draft
    private createTaskAsDraft(formData: any) {
        const taskData: CreateTaskTemplateDto = {
            ...formData,
            procedureId: parseInt(this.procedureId),
            label: 'draft',
            status: 'draft',
            flow: {
                steps: ["review", "approval"],
                order: "sequential"
            }
        };

        this.taskTemplateService.create(taskData).subscribe({
            next: (createdTask) => {
                console.log('Task auto-saved as draft:', createdTask);

                // Store the created task ID
                this.taskCreationService.setCreatedTaskId(createdTask.id);

                // Update URL with task ID
                this.updateUrlWithTaskId(createdTask.id);

                // Mark as auto-saved
                this.lastAutoSavedData = formData;

                // Update form data in service
                this.taskCreationService.setFormData(formData);

                // Save tags if any are selected
                if (this.selectedTagIds.length > 0) {
                    console.log('Auto-save: Saving tags for newly created task:', createdTask.id, 'Tags:', this.selectedTagIds);
                    this.replaceTaskTags(createdTask.id, this.selectedTagIds);
                } else {
                    console.log('Auto-save: No tags to save for newly created task');
                }

                // Refresh tags component to show any existing tags
                setTimeout(() => {
                    this.refreshTagsIfTaskIdAvailable();
                }, 100); // Small delay to ensure task ID is properly set

                // Refresh collaborators component to show any existing collaborators
                setTimeout(() => {
                    this.refreshCollaboratorsIfTaskIdAvailable();
                }, 150); // Slightly longer delay to ensure tags are loaded first

                // Reset auto-saving state
                this.taskCreationService.setAutoSaving(false);
            },
            error: (error) => {
                console.error('Error auto-saving task as draft:', error);
                // Reset auto-saving state on error
                this.taskCreationService.setAutoSaving(false);
            }
        });
    }

    // Update existing task as draft
    private updateTaskAsDraft(taskId: number, formData: any) {
        const updateData = {
            ...formData,
            label: 'draft',
            status: 'draft'
        };

        this.taskTemplateService.update(taskId, updateData).subscribe({
            next: (updatedTask) => {
                console.log('Task auto-updated as draft:', updatedTask);

                // Mark as auto-saved
                this.lastAutoSavedData = formData;

                // Update form data in service
                this.taskCreationService.setFormData(formData);

                // Save tags if any are selected
                if (this.selectedTagIds.length > 0) {
                    console.log('Auto-save: Saving tags for updated task:', taskId, 'Tags:', this.selectedTagIds);
                    this.replaceTaskTags(taskId, this.selectedTagIds);
                } else {
                    console.log('Auto-save: No tags to save for updated task');
                }

                // Reset auto-saving state
                this.taskCreationService.setAutoSaving(false);
            },
            error: (error) => {
                console.error('Error auto-updating task as draft:', error);
                // Reset auto-saving state on error
                this.taskCreationService.setAutoSaving(false);
            }
        });
    }

    // Update URL with task ID
    private updateUrlWithTaskId(taskId: number) {
        const currentUrl = this.router.url;
        const urlParts = currentUrl.split('?');
        const baseUrl = urlParts[0];
        const queryParams = new URLSearchParams(urlParts[1] || '');

        // Add or update taskId parameter
        queryParams.set('taskId', taskId.toString());

        // Maintain procedureId if it exists
        if (this.procedureId) {
            queryParams.set('procedureId', this.procedureId);
        }

        const newUrl = `${baseUrl}?${queryParams.toString()}`;
        this.router.navigateByUrl(newUrl, { replaceUrl: true });
    }

    // Check for existing draft task
    private checkForExistingDraft() {
        // This method can be implemented to check if there's already a draft task
        // for the current procedure and user, and populate the form accordingly
        console.log('Checking for existing draft task for procedure:', this.procedureId);
    }

    ngOnDestroy() {
        if (this.autoSaveTimeout) {
            clearTimeout(this.autoSaveTimeout);
        }
        this.subscription.unsubscribe();
    }

    getAutoSaving(): boolean {
        return this.taskCreationService.getAutoSaving();
    }

    getLastAutoSavedData(): any {
        return this.lastAutoSavedData;
    }

    // Public method to manually trigger auto-save
    public triggerAutoSave() {
        const titleValue = this.taskForm.get('titleText')?.value;
        const descriptionValue = this.taskForm.get('descriptionText')?.value;

        if (titleValue && titleValue.trim() && this.procedureId) {
            this.autoSaveAsDraft(titleValue.trim(), descriptionValue || '');
        }
    }

    // Public method to manually save tags (useful for explicit tag saving)
    public saveTagsNow() {
        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        if (currentTaskId && this.selectedTagIds.length > 0) {
            console.log('Manually saving tags for task:', currentTaskId, 'Tags:', this.selectedTagIds);
            this.replaceTaskTags(currentTaskId, this.selectedTagIds);
        } else {
            console.log('Cannot save tags: No task ID or no tags selected');
        }
    }

    // Get form values for task creation
    getFormValues() {
        return this.taskForm.value;
    }

    // Check if form is valid
    isFormValid(): boolean {
        return this.taskForm.valid;
    }

    handleGuideAdd(payload: any) {
        console.log('Guide added:', payload);
        this.uploadedFiles = payload.files;
        // Store or display uploaded guide info
    }

    removeFile(index: number) {
        this.uploadedFiles.splice(index, 1);
    }

    // Get task ID for tags component (returns undefined if null)
    getTaskIdForTags(): number | undefined {
        const taskId = this.taskCreationService.getCreatedTaskId();
        console.log('getTaskIdForTags called, returning:', taskId);
        return taskId || undefined;
    }

    // Get task ID for collaborators component (returns undefined if null)
    getTaskIdForCollaborators(): number | undefined {
        const taskId = this.taskCreationService.getCreatedTaskId();
        console.log('getTaskIdForCollaborators called, returning:', taskId);
        return taskId || undefined;
    }

    // Refresh tags when task ID becomes available
    private refreshTagsIfTaskIdAvailable() {
        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        if (currentTaskId) {
            console.log('Task ID available, refreshing tags for task:', currentTaskId);
            this.loadTaskTags(currentTaskId);
        } else {
            console.log('No task ID available yet, tags will be loaded when task is created');
        }
    }

    // Refresh collaborators when task ID becomes available
    private refreshCollaboratorsIfTaskIdAvailable() {
        const currentTaskId = this.taskCreationService.getCreatedTaskId();
        if (currentTaskId) {
            console.log('Task ID available, collaborators component will auto-refresh for task:', currentTaskId);
            // The collaborators component will automatically refresh when taskTemplateId changes
        } else {
            console.log('No task ID available yet, collaborators will be loaded when task is created');
        }
    }

    // Handle tags changes
    onTagsChanged(tagIds: number[]) {
        this.selectedTagIds = tagIds;
        console.log('Tags changed:', tagIds);
        console.log('Tags stored locally, will be saved during next auto-save operation');

        // Don't save tags immediately - they will be saved during the next auto-save
        // This prevents duplicate API calls when both auto-save and immediate tag save happen
    }

    // Handle collaborators changes
    onCollaboratorsChanged(collaborators: any[]) {
        console.log('Collaborators changed:', collaborators);
        // Store collaborators locally - they will be managed by the collaborators component
        // No need to save them here as the component handles its own API calls
    }

    // Save task tags
    private saveTaskTags(taskId: number, tagIds: number[]) {
        console.log('Saving tags for task:', taskId, 'Tags:', tagIds);

        this.procedureTaskTagsService.addTagsToTaskTemplate(taskId, tagIds).subscribe({
            next: (result) => {
                console.log('Tags saved successfully for task:', result);
            },
            error: (error) => {
                console.error('Error saving tags for task:', error);
            }
        });
    }

    // Replace all task tags (more efficient for bulk operations)
    private replaceTaskTags(taskId: number, tagIds: number[]) {
        // Prevent duplicate tag saving operations
        if (this.isSavingTags) {
            console.log('=== TAGS ALREADY BEING SAVED, SKIPPING ===');
            return;
        }

        this.isSavingTags = true;
        console.log('=== REPLACING TASK TAGS ===');
        console.log('Task ID:', taskId);
        console.log('Tags to save:', tagIds);
        console.log('API endpoint: PUT /procedure-task-tags/task-template/' + taskId + '/tags');
        console.log('Request payload:', { tagIds, createdBy: 'admin-user' });

        this.procedureTaskTagsService.replaceTaskTemplateTags(taskId, tagIds).subscribe({
            next: (result) => {
                console.log('=== TAGS REPLACED SUCCESSFULLY ===');
                console.log('Result:', result);
                this.isSavingTags = false;
            },
            error: (error) => {
                console.error('=== ERROR REPLACING TAGS ===');
                console.error('Error:', error);
                this.isSavingTags = false;
            }
        });
    }

    // Load task tags when task ID is available
    private loadTaskTags(taskId: number) {
        console.log('Loading tags for task:', taskId);
        console.log('Calling API endpoint: /procedure-task-tags/task-template/' + taskId);

        this.procedureTaskTagsService.getTaskTemplateTags(taskId).subscribe({
            next: (procedureTaskTags) => {
                const tagIds = procedureTaskTags.map(ptt => ptt.tagId);
                this.selectedTagIds = tagIds;
                console.log('Successfully loaded task tags:', procedureTaskTags);
                console.log('Extracted tag IDs:', tagIds);

                // Update the tags component if it's available
                if (this.tagsComponent) {
                    console.log('Tags component available, updating selected tags');
                    // The tags component will handle loading the actual tag objects
                    // We just need to set the selected tag IDs
                    this.tagsComponent.selectedTags = procedureTaskTags.map(ptt => ptt.tag);
                } else {
                    console.log('Tags component not available yet');
                }
            },
            error: (error) => {
                console.error('Error loading task tags from /procedure-task-tags/task-template/' + taskId + ':', error);
            }
        });
    }
}
