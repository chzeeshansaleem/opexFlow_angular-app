import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    HostListener,
    Input,
    Output,
    EventEmitter,
    OnInit,
    OnChanges,
    SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TagsService, Tag } from '../../../../services/tags.service';
import {
    ProcedureTaskTagsService,
    ProcedureTaskTag,
} from '../../../../services/procedure-task-tags.service';
import { NotificationService } from '../../../../services/notification.service';

@Component({
    selector: 'app-tags',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './tags.component.html',
    styleUrl: './tags.component.css',
})
export class TagsComponent implements OnInit, OnChanges {
    @Input() titleClass = 'text-base text-body-default';
    @Input() procedureId?: number;
    @Input() entityTypeId: number = 1; // Default to procedure (1)
    @Input() entityObjectId?: number;
    @Output() tagsChanged = new EventEmitter<number[]>();

    tags: Tag[] = [];
    selectedTags: Tag[] = [];
    tagSearch = '';
    showDropdown = false;
    loading = false;
    loadingSelectedTags = false;

    constructor(
        private eRef: ElementRef,
        private tagsService: TagsService,
        private procedureTaskTagsService: ProcedureTaskTagsService,
        private notificationService: NotificationService
    ) {}

    ngOnInit() {
        this.loadTags();
        this.loadSelectedTags();
    }

    ngOnChanges(changes: SimpleChanges) {
        console.log('TagsComponent: ngOnChanges triggered with changes:', changes);
        if (changes['procedureId'] || changes['entityObjectId']) {
            console.log('TagsComponent: procedureId or entityObjectId changed, reloading selected tags');
            console.log('TagsComponent: New entityObjectId:', this.entityObjectId);
            this.loadSelectedTags();
        }
    }

    loadTags() {
        this.loading = true;
        this.tagsService.getActiveTags().subscribe({
            next: (tags) => {
                this.tags = tags;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading tags:', error);
                this.notificationService.showError('Failed to load tags');
                this.loading = false;
            },
        });
    }

    loadSelectedTags() {
        if (!this.entityObjectId) {
            this.selectedTags = [];
            return;
        }

        console.log('TagsComponent: Loading selected tags for entityTypeId:', this.entityTypeId, 'entityObjectId:', this.entityObjectId);
        this.loadingSelectedTags = true;

        // Use the procedure-specific endpoint for better performance
        if (this.entityTypeId === 1 && this.entityObjectId) {
            console.log('TagsComponent: Using procedure-specific endpoint for entity:', this.entityObjectId);
            this.procedureTaskTagsService
                .getProcedureTags(this.entityObjectId)
                .subscribe({
                    next: (procedureTaskTags) => {
                        this.selectedTags = procedureTaskTags.map(
                            (ptt) => ptt.tag
                        );
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                        this.loadingSelectedTags = false;
                    },
                    error: (error) => {
                        console.error('Error loading selected tags:', error);
                        this.notificationService.showError(
                            'Failed to load selected tags'
                        );
                        this.loadingSelectedTags = false;
                    },
                });
        } else if (this.entityTypeId === 2 && this.entityObjectId) {
            // Use task template-specific endpoint for better performance
            console.log('TagsComponent: Using task template-specific endpoint for task:', this.entityObjectId);
            console.log('TagsComponent: Calling /procedure-task-tags/task-template/' + this.entityObjectId);
            this.procedureTaskTagsService
                .getTaskTemplateTags(this.entityObjectId)
                .subscribe({
                    next: (procedureTaskTags) => {
                        console.log('TagsComponent: Successfully loaded task template tags:', procedureTaskTags);
                        this.selectedTags = procedureTaskTags.map(
                            (ptt) => ptt.tag
                        );
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                        this.loadingSelectedTags = false;
                    },
                    error: (error) => {
                        console.error('Error loading selected tags:', error);
                        this.notificationService.showError(
                            'Failed to load selected tags'
                        );
                        this.loadingSelectedTags = false;
                    },
                });
        } else {
            // Fallback to generic entity endpoint
            console.log('TagsComponent: Using generic entity endpoint for entityTypeId:', this.entityTypeId, 'entityObjectId:', this.entityObjectId);
            this.procedureTaskTagsService
                .getEntityTags(this.entityTypeId, this.entityObjectId)
                .subscribe({
                    next: (procedureTaskTags) => {
                        this.selectedTags = procedureTaskTags.map(
                            (ptt) => ptt.tag
                        );
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                        this.loadingSelectedTags = false;
                    },
                    error: (error) => {
                        console.error('Error loading selected tags:', error);
                        this.notificationService.showError(
                            'Failed to load selected tags'
                        );
                        this.loadingSelectedTags = false;
                    },
                });
        }
    }

    get filteredTags() {
        const search = this.tagSearch.toLowerCase();
        return this.tags.filter(
            (tag) =>
                tag.name.toLowerCase().includes(search) &&
                !this.selectedTags.find((sel) => sel.id === tag.id)
        );
    }

    selectTag(tag: Tag) {
        // If no entity ID is provided, just add to local selection without API call
        if (!this.entityObjectId) {
            this.selectedTags.push(tag);
            this.tagsChanged.emit(this.selectedTags.map((t) => t.id));
            this.tagSearch = '';
            this.showDropdown = false;
            return;
        }

        this.selectedTags.push(tag);
        this.tagsChanged.emit(this.selectedTags.map((t) => t.id));
        this.tagSearch = '';
        this.showDropdown = false;

        // Add tag to entity via API using the junction table
        if (this.entityTypeId === 1 && this.entityObjectId) {
            // Use procedure-specific endpoint
            this.procedureTaskTagsService
                .addTagsToProcedure(this.entityObjectId, [tag.id])
                .subscribe({
                    next: () => {
                        this.notificationService.showSuccess(
                            'Tag added successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Error adding tag:', error);
                        this.notificationService.showError('Failed to add tag');
                        // Remove tag from UI if API call failed
                        this.selectedTags = this.selectedTags.filter(
                            (t) => t.id !== tag.id
                        );
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                    },
                });
        } else if (this.entityTypeId === 2 && this.entityObjectId) {
            // Use task template-specific endpoint
            this.procedureTaskTagsService
                .addTagsToTaskTemplate(this.entityObjectId, [tag.id])
                .subscribe({
                    next: () => {
                        this.notificationService.showSuccess(
                            'Tag added successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Error adding tag:', error);
                        this.notificationService.showError('Failed to add tag');
                        // Remove tag from UI if API call failed
                        this.selectedTags = this.selectedTags.filter(
                            (t) => t.id !== tag.id
                        );
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                    },
                });
        } else {
            // Use generic entity endpoint
            this.procedureTaskTagsService
                .addTagsToEntity(this.entityTypeId, this.entityObjectId, [
                    tag.id,
                ])
                .subscribe({
                    next: () => {
                        this.notificationService.showSuccess(
                            'Tag added successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Error adding tag:', error);
                        this.notificationService.showError('Failed to add tag');
                        // Remove tag from UI if API call failed
                        this.selectedTags = this.selectedTags.filter(
                            (t) => t.id !== tag.id
                        );
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                    },
                });
        }
    }

    removeTag(tag: Tag) {
        // If no entity ID is provided, just remove from local selection without API call
        if (!this.entityObjectId) {
            this.selectedTags = this.selectedTags.filter(
                (t) => t.id !== tag.id
            );
            this.tagsChanged.emit(this.selectedTags.map((t) => t.id));
            return;
        }

        this.selectedTags = this.selectedTags.filter((t) => t.id !== tag.id);
        this.tagsChanged.emit(this.selectedTags.map((t) => t.id));

        // Remove tag from entity via API using the junction table
        if (this.entityTypeId === 1 && this.entityObjectId) {
            // Use procedure-specific endpoint
            this.procedureTaskTagsService
                .removeTagsFromProcedure(this.entityObjectId, [tag.id])
                .subscribe({
                    next: () => {
                        this.notificationService.showSuccess(
                            'Tag removed successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Error removing tag:', error);
                        this.notificationService.showError(
                            'Failed to remove tag'
                        );
                        // Add tag back to UI if API call failed
                        this.selectedTags.push(tag);
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                    },
                });
        } else if (this.entityTypeId === 2 && this.entityObjectId) {
            // Use task template-specific endpoint
            this.procedureTaskTagsService
                .removeTagsFromTaskTemplate(this.entityObjectId, [tag.id])
                .subscribe({
                    next: () => {
                        this.notificationService.showSuccess(
                            'Tag removed successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Error removing tag:', error);
                        this.notificationService.showError(
                            'Failed to remove tag'
                        );
                        // Add tag back to UI if API call failed
                        this.selectedTags.push(tag);
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                    },
                });
        } else {
            // Use generic entity endpoint
            this.procedureTaskTagsService
                .removeTagsFromEntity(this.entityTypeId, this.entityObjectId, [
                    tag.id,
                ])
                .subscribe({
                    next: () => {
                        this.notificationService.showSuccess(
                            'Tag removed successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Error removing tag:', error);
                        this.notificationService.showError(
                            'Failed to remove tag'
                        );
                        // Add tag back to UI if API call failed
                        this.selectedTags.push(tag);
                        this.tagsChanged.emit(
                            this.selectedTags.map((t) => t.id)
                        );
                    },
                });
        }
    }

    addNewTag() {
        const trimmed = this.tagSearch.trim();
        if (!trimmed) return;

        const exists = this.tags.find(
            (t) => t.name.toLowerCase() === trimmed.toLowerCase()
        );

        if (exists) {
            this.selectTag(exists);
            return;
        }

        // Create new tag
        this.tagsService.createTag({ name: trimmed }).subscribe({
            next: (newTag) => {
                this.tags.push(newTag);
                this.selectTag(newTag);
                this.notificationService.showSuccess(
                    'Tag created successfully'
                );
            },
            error: (error) => {
                console.error('Error creating tag:', error);
                this.notificationService.showError('Failed to create tag');
            },
        });
    }

    hasExistingTag(): boolean {
        return this.filteredTags.some(
            (t) => t.name.toLowerCase() === this.tagSearch.toLowerCase()
        );
    }

    @HostListener('document:click', ['$event'])
    clickOutside(event: Event) {
        if (!this.eRef.nativeElement.contains(event.target)) {
            this.showDropdown = false;
        }
    }
}
