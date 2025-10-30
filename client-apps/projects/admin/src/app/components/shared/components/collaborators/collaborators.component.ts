import { CommonModule } from '@angular/common';
import {
    Component,
    HostListener,
    Input,
    OnInit,
    OnChanges,
    Output,
    EventEmitter,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    ProcedureCollaboratorsService,
    CreateProcedureCollaboratorDto,
    ProcedureCollaborator,
} from '../../../../services/procedure-collaborators.service';
import {
    TaskTemplateCollaboratorsService,
    CreateTaskTemplateCollaboratorDto,
    TaskTemplateCollaborator,
} from '../../../../services/task-template-collaborators.service';
import { CollaboratorsTypeEnum } from '../../../../core/enum/collaborators-type.enum';
import { NotificationService } from '../../../../services/notification.service';
import {
    Collaborator,
    CollaboratorsStateService,
} from '../../../../services/collaborators-state.service';

@Component({
    selector: 'app-collaborators',
    imports: [CommonModule, FormsModule],
    templateUrl: './collaborators.component.html',
    styleUrl: './collaborators.component.css',
})
export class CollaboratorsComponent implements OnInit, OnChanges {
    @Input() title: String = 'Collaborators';
    @Input() titleClass = 'text-base text-body-default';
    @Input() procedureId?: number;
    @Input() taskTemplateId?: number;
    @Input() entityType: 'procedure' | 'task-template' = 'procedure';
    @Output() collaboratorsChanged = new EventEmitter<Collaborator[]>();

    collaborators: Collaborator[] = [];
    procedureCollaborators: ProcedureCollaborator[] = [];
    taskTemplateCollaborators: TaskTemplateCollaborator[] = [];
    loading = false;
    query = '';
    showDropdown = false;

    allUsers: Collaborator[] = [
        {
            id: '1',
            name: 'John Doe',
            email: 'john.doe@example.com',
            avatar: '',
            initials: 'JD',
            color: '#3b82f6',
        },
        {
            id: '2',
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            avatar: '',
            initials: 'JS',
            color: '#10b981',
        },
        {
            id: '3',
            name: 'Bob Johnson',
            email: 'bob.johnson@example.com',
            avatar: '',
            initials: 'BJ',
            color: '#f59e0b',
        },
        {
            id: '4',
            name: 'Alice Brown',
            email: 'alice.brown@example.com',
            avatar: '',
            initials: 'AB',
            color: '#ef4444',
        },
        {
            id: '5',
            name: 'Charlie Wilson',
            email: 'charlie.wilson@example.com',
            avatar: '',
            initials: 'CW',
            color: '#8b5cf6',
        },
    ];

    constructor(
        private procedureCollaboratorsService: ProcedureCollaboratorsService,
        private taskTemplateCollaboratorsService: TaskTemplateCollaboratorsService,
        private collaboratorsStateService: CollaboratorsStateService,
        private notificationService: NotificationService
    ) {}

    ngOnInit() {
        this.loadCollaborators();
    }

    ngOnChanges() {
        if (this.procedureId || this.taskTemplateId) {
            this.loadCollaborators();
        } else {
            this.collaboratorsStateService.updateCollaborators([]);
        }
    }

    loadCollaborators() {
        if (this.entityType === 'procedure' && this.procedureId) {
            this.loadProcedureCollaborators();
        } else if (this.entityType === 'task-template' && this.taskTemplateId) {
            this.loadTaskTemplateCollaborators();
        }
    }

    loadProcedureCollaborators() {
        if (!this.procedureId) return;

        this.loading = true;
        this.procedureCollaboratorsService
            .getCollaboratorsByProcedure(this.procedureId)
            .subscribe({
                next: (collaborators) => {
                    this.procedureCollaborators = collaborators;
                    // Map backend collaborators to UI collaborators
                    this.collaborators = collaborators.map((collab) => {
                        const user = this.allUsers.find(
                            (u) => u.id === collab.collaboratorId.toString()
                        );
                        return (
                            user || {
                                id: collab.collaboratorId.toString(),
                                name: `User ${collab.collaboratorId}`,
                                email: `user${collab.collaboratorId}@example.com`,
                                avatar: '',
                                initials: `U${collab.collaboratorId}`,
                                color: '#4b5563',
                            }
                        );
                    });
                    // Update the state service with current collaborators
                    this.collaboratorsStateService.updateCollaborators(
                        this.collaborators
                    );
                    console.log(
                        'Updated state service with procedure collaborators:',
                        this.collaborators
                    );
                    this.loading = false;
                },
                error: (error) => {
                    console.error(
                        'Failed to load procedure collaborators:',
                        error
                    );
                    this.notificationService.showError(
                        'Failed to load collaborators'
                    );
                    this.loading = false;
                },
            });
    }

    loadTaskTemplateCollaborators() {
        if (!this.taskTemplateId) return;

        this.loading = true;
        this.taskTemplateCollaboratorsService
            .getCollaborators(this.taskTemplateId)
            .subscribe({
                next: (collaborators) => {
                    this.taskTemplateCollaborators = collaborators;
                    // Map backend collaborators to UI collaborators
                    this.collaborators = collaborators.map((collab) => {
                        const user = this.allUsers.find(
                            (u) => u.id === collab.collaboratorId.toString()
                        );
                        return (
                            user || {
                                id: collab.collaboratorId.toString(),
                                name: `User ${collab.collaboratorId}`,
                                email: `user${collab.collaboratorId}@example.com`,
                                avatar: '',
                                initials: `U${collab.collaboratorId}`,
                                color: '#4b5563',
                            }
                        );
                    });
                    // Update the state service with current collaborators
                    this.collaboratorsStateService.updateCollaborators(
                        this.collaborators
                    );
                    console.log(
                        'Updated state service with task template collaborators:',
                        this.collaborators
                    );
                    this.loading = false;
                },
                error: (error) => {
                    console.error(
                        'Failed to load task template collaborators:',
                        error
                    );
                    this.notificationService.showError(
                        'Failed to load collaborators'
                    );
                    this.loading = false;
                },
            });
    }

    get filteredUsers(): Collaborator[] {
        const lower = this.query.toLowerCase();
        return this.allUsers.filter(
            (user) =>
                !this.collaborators.some((c) => c.id === user.id) &&
                (user.name.toLowerCase().includes(lower) ||
                    user.email.toLowerCase().includes(lower))
        );
    }

    addCollaborator(user: Collaborator) {
        if (!this.procedureId && !this.taskTemplateId) {
            this.notificationService.showError(
                'Procedure ID or Task Template ID is required to add collaborators'
            );
            return;
        }

        if (this.entityType === 'procedure' && this.procedureId) {
            const dto: CreateProcedureCollaboratorDto = {
                procedureId: this.procedureId,
                collaboratorId: parseInt(user.id),
                type: 'User' as CollaboratorsTypeEnum,
            };
            this.procedureCollaboratorsService.createCollaborator(dto).subscribe({
                next: (newCollaborator) => {
                    this.collaborators.push(user);
                    this.procedureCollaborators.push(newCollaborator);
                    this.query = '';
                    this.showDropdown = false;
                    this.collaboratorsChanged.emit(this.collaborators);
                    this.collaboratorsStateService.updateCollaborators(
                        this.collaborators
                    );
                    this.notificationService.showSuccess(
                        'Collaborator added successfully'
                    );
                },
                error: (error) => {
                    console.error('Failed to add collaborator:', error);
                    this.notificationService.showError(
                        'Failed to add collaborator'
                    );
                },
            });
        } else if (this.entityType === 'task-template' && this.taskTemplateId) {
            const dto: CreateTaskTemplateCollaboratorDto = {
                collaboratorId: parseInt(user.id),
                type: 'User' as CollaboratorsTypeEnum,
            };
            this.taskTemplateCollaboratorsService.addCollaborator(this.taskTemplateId, dto).subscribe({
                next: (newCollaborator: TaskTemplateCollaborator) => {
                    this.collaborators.push(user);
                    this.taskTemplateCollaborators.push(newCollaborator);
                    this.query = '';
                    this.showDropdown = false;
                    this.collaboratorsChanged.emit(this.collaborators);
                    this.collaboratorsStateService.updateCollaborators(
                        this.collaborators
                    );
                    this.notificationService.showSuccess(
                        'Collaborator added successfully'
                    );
                },
                error: (error: any) => {
                    console.error('Failed to add collaborator:', error);
                    this.notificationService.showError(
                        'Failed to add collaborator'
                    );
                },
            });
        }
    }

    removeCollaborator(index: number) {
        const collaborator = this.collaborators[index];
        let procedureCollaborator: ProcedureCollaborator | undefined;
        let taskTemplateCollaborator: TaskTemplateCollaborator | undefined;

        if (this.entityType === 'procedure' && this.procedureId) {
            procedureCollaborator = this.procedureCollaborators.find(
                (pc) => pc.collaboratorId.toString() === collaborator.id
            );
        } else if (this.entityType === 'task-template' && this.taskTemplateId) {
            taskTemplateCollaborator = this.taskTemplateCollaborators.find(
                (tpc) => tpc.collaboratorId.toString() === collaborator.id
            );
        }

        if (procedureCollaborator) {
            this.procedureCollaboratorsService
                .deleteCollaborator(procedureCollaborator.id)
                .subscribe({
                    next: () => {
                        this.collaborators.splice(index, 1);
                        this.procedureCollaborators =
                            this.procedureCollaborators.filter(
                                (pc) => pc.id !== procedureCollaborator.id
                            );
                        this.collaboratorsChanged.emit(this.collaborators);
                        this.collaboratorsStateService.updateCollaborators(
                            this.collaborators
                        );
                        this.notificationService.showSuccess(
                            'Collaborator removed successfully'
                        );
                    },
                    error: (error) => {
                        console.error('Failed to remove collaborator:', error);
                        this.notificationService.showError(
                            'Failed to remove collaborator'
                        );
                    },
                });
        } else if (taskTemplateCollaborator) {
            this.taskTemplateCollaboratorsService
                .removeCollaborator(this.taskTemplateId!, taskTemplateCollaborator.collaboratorId)
                .subscribe({
                    next: () => {
                        this.collaborators.splice(index, 1);
                        this.taskTemplateCollaborators =
                            this.taskTemplateCollaborators.filter(
                                (tpc) => tpc.id !== taskTemplateCollaborator.id
                            );
                        this.collaboratorsChanged.emit(this.collaborators);
                        this.collaboratorsStateService.updateCollaborators(
                            this.collaborators
                        );
                        this.notificationService.showSuccess(
                            'Collaborator removed successfully'
                        );
                    },
                    error: (error: any) => {
                        console.error('Failed to remove collaborator:', error);
                        this.notificationService.showError(
                            'Failed to remove collaborator'
                        );
                    },
                });
        } else {
            // Fallback: just remove from UI if backend record not found
            this.collaborators.splice(index, 1);
            this.collaboratorsChanged.emit(this.collaborators);
            this.collaboratorsStateService.updateCollaborators(
                this.collaborators
            );
        }
    }

    onInputFocus() {
        this.showDropdown = true;
    }

    // Close dropdown on outside click
    @HostListener('document:click', ['$event'])
    onClickOutside(event: MouseEvent) {
        const target = event.target as HTMLElement;
        if (!target.closest('.collab-dropdown-container')) {
            this.showDropdown = false;
        }
    }
}
