import { CommonModule } from '@angular/common';
import {
    Component,
    Input,
    Output,
    EventEmitter,
    OnChanges,
    OnInit,
    OnDestroy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import {
    ProcedureService,
    ProcedureUpdatePayload,
    Procedure,
    ProcedureTeam,
} from '../../../services/procedure.service';
import { NotificationService } from '../../../services/notification.service';
import { apiUrl } from '../../../utils/api.util';
import {
    CollaboratorsStateService,
    Collaborator,
} from '../../../services/collaborators-state.service';
import { Subscription } from 'rxjs';
import { ProcedureDataService } from '../../../services/procedure-data.service';
import { TaskCountService } from '../../../services/task-count.service';

// Using Collaborator interface from CollaboratorsStateService

interface Team {
    id: string;
    name: string;
    icon: string;
    count: number;
}

@Component({
    selector: 'app-procedure-header',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './procedure-header.component.html',
    styleUrl: './procedure-header.component.css',
})
export class ProcedureHeaderComponent implements OnChanges, OnInit, OnDestroy {
    @Input() procedureLabel: string = 'Untitled Procedure';
    @Input() isCreateMode: boolean = false;
    @Input() currentProcedure: Procedure | null = null;
    @Output() procedureCreated = new EventEmitter<any>();

    collaborators: Collaborator[] = [];
    selectedTeams: Team[] = [];
    taskCount: number = 0;
    private subscription = new Subscription();

    constructor(
        private router: Router,
        private procedureService: ProcedureService,
        private notificationService: NotificationService,
        private collaboratorsStateService: CollaboratorsStateService,
        private procedureDataService: ProcedureDataService,
        private taskCountService: TaskCountService
    ) {
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                const currentRoute = event.urlAfterRedirects.split('/')[1];
                this.activeTab = currentRoute;
            }
        });
    }

    ngOnInit() {
        // If in create mode, start with editing the title
        if (this.isCreateMode) {
            this.startEditTitle();
        }

        // Subscribe to collaborators changes
        this.subscription.add(
            this.collaboratorsStateService.collaborators$.subscribe(
                (collaborators) => {
                    this.collaborators = collaborators;
                }
            )
        );

        // Subscribe to teams changes for real-time updates
        this.subscription.add(
            this.procedureDataService.currentTeams$.subscribe(
                (teams) => {
                    console.log('Header - Teams updated:', teams);

                    // Convert API ProcedureTeam objects to Team objects for display
                    this.selectedTeams = teams.map(pt => ({
                        id: pt.group.id.toString(),
                        name: pt.group.name,
                        icon: 'users', // Default icon since backend doesn't provide one
                        count: 0
                    }));

                    console.log('Header - Updated teams for display:', this.selectedTeams);
                }
            )
        );

        // Subscribe to task count changes - this will react to all count updates
        this.subscription.add(
            this.taskCountService.taskCounts$.subscribe(counts => {
                console.log('Header - Task counts updated:', counts);
                if (this.currentProcedure?.id) {
                    const newCount = counts.get(this.currentProcedure.id) || 0;
                    console.log('Header - Updating task count from', this.taskCount, 'to', newCount);
                    this.taskCount = newCount;
                    this.updateTasksTabCount();
                }
            })
        );

        // If we already have a currentProcedure, load the task count immediately
        if (this.currentProcedure?.id && this.currentProcedure.id !== 'create') {
            console.log('Header - ngOnInit: Loading initial task count for procedure:', this.currentProcedure.id);
            this.loadTaskCount();
        }
    }

    ngOnChanges(changes: any) {
        // If create mode changes, handle accordingly
        if (changes.isCreateMode && changes.isCreateMode.currentValue) {
            this.startEditTitle();
        }

        // If currentProcedure changes, load the teams and task count
        if (changes.currentProcedure && this.currentProcedure?.id && this.currentProcedure.id !== 'create') {
            this.loadProcedureTeams();
            this.loadTaskCount();
        } else if (changes.currentProcedure && (!this.currentProcedure?.id || this.currentProcedure.id === 'create')) {
            // Clear teams and task count if no procedure or in create mode
            this.selectedTeams = [];
            this.taskCount = 0;
            this.updateTasksTabCount();
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    loadProcedureTeams() {
        if (!this.currentProcedure?.id || this.currentProcedure.id === 'create') {
            return;
        }

        console.log('Loading teams for procedure header:', this.currentProcedure.id);

        this.subscription.add(
            this.procedureService.getProcedureTeams(this.currentProcedure.id).subscribe({
                next: (apiTeams) => {
                    console.log('Header - API response - procedure teams:', apiTeams);

                    // Convert API ProcedureTeam objects to Team objects for display
                    this.selectedTeams = apiTeams.map(pt => ({
                        id: pt.group.id.toString(),
                        name: pt.group.name,
                        icon: 'users', // Default icon since backend doesn't provide one
                        count: 0
                    }));

                    console.log('Header - Converted teams for display:', this.selectedTeams);
                },
                error: (error) => {
                    console.error('Error loading procedure teams in header:', error);
                    this.selectedTeams = [];
                }
            })
        );
    }

    loadTaskCount() {
        if (!this.currentProcedure?.id || this.currentProcedure.id === 'create') {
            return;
        }

        console.log('Loading task count for procedure header:', this.currentProcedure.id);

        this.subscription.add(
            this.taskCountService.getTaskCount(this.currentProcedure.id).subscribe({
                next: (count) => {
                    console.log('Header - Task count loaded from API:', count);
                    this.taskCount = count;
                    this.updateTasksTabCount();
                },
                error: (error) => {
                    console.error('Error loading task count in header:', error);
                    this.taskCount = 0;
                    this.updateTasksTabCount();
                }
            })
        );
    }

    updateTasksTabCount() {
        // Update the tasks tab count in the tabs array
        const tasksTab = this.tabs.find(tab => tab.id === 'tasks');
        if (tasksTab) {
            console.log('Header - Updating tasks tab count from', tasksTab.count, 'to', this.taskCount);
            tasksTab.count = this.taskCount;
        }
    }

    // Method to refresh task count (can be called from parent components)
    refreshTaskCount(): void {
        if (this.currentProcedure?.id) {
            console.log('Header - Manually refreshing task count for procedure:', this.currentProcedure.id);
            this.taskCountService.refreshTaskCount(this.currentProcedure.id);
        }
    }

    activeTab = 'summary';
    updateText = '';
    searchText = '';
    isSaving = false;

    tabs = [
        { id: 'summary', name: 'Summary', route: 'summary', count: 0 },
        { id: 'tasks', name: 'Tasks', route: 'tasks', count: 2 },
        { id: 'training', name: 'Training', route: 'training', count: 0 },
        { id: 'guides', name: 'Guides', route: 'guides', count: 0 },
    ];

    activeFilters = [
        { type: 'time', label: 'Recent events' },
        { type: 'date', label: 'Date' },
        { type: 'event', label: 'Event type' },
        { type: 'collaborator', label: 'Collaborator' },
    ];

    // Default collaborators will be overridden by input
    defaultCollaborators: Collaborator[] = [
        {
            id: '1',
            name: 'Adele Rogers',
            email: 'adele@leanix.com',
            avatar: '',
            initials: 'AR',
            color: '#10b981',
        },
        {
            id: '2',
            name: 'Tablet Hovis',
            email: 'tablet.hovis@leanix.com',
            avatar: '',
            initials: 'TH',
            color: '#3b82f6',
        },
        {
            id: '3',
            name: 'Andreea Anca',
            email: 'andreea.anca@leanix.com',
            avatar: '',
            initials: 'AA',
            color: '#8b5cf6',
        },
        {
            id: '4',
            name: 'Andreea Anca',
            email: 'andreea.anca@leanix.com',
            avatar: '',
            initials: 'AA',
            color: '#c026d3',
        },
        {
            id: '5',
            name: 'Tablet Hovis',
            email: 'tablet.hovis@leanix.com',
            avatar: '',
            initials: 'TH',
            color: '#2563eb',
        },
        {
            id: '6',
            name: 'Adele Rogers',
            email: 'adele@leanix.com',
            avatar: '',
            initials: 'AR',
            color: '#059669',
        },
    ];

    get title(): string {
        return this.procedureLabel || 'Untitled Procedure';
    }

    get displayCollaborators(): Collaborator[] {
        const result =
            this.collaborators.length > 0
                ? this.collaborators
                : this.defaultCollaborators;
        console.log('Display collaborators:', result);
        return result;
    }

    get collaboratorCount(): number {
        return this.displayCollaborators.length;
    }

    isEditingTitle = false;
    editedTitle = '';

    startEditTitle() {
        this.editedTitle = this.title;
        this.isEditingTitle = true;
    }

    saveTitle() {
        const newTitle = this.editedTitle.trim() || 'Untitled Procedure';

        if (newTitle === this.title) {
            this.isEditingTitle = false;
            return;
        }

        this.isSaving = true;

        // Check if we're updating an existing procedure or creating a new one
        if (this.currentProcedure?.id) {
            // Update existing procedure
            const payload: Partial<ProcedureUpdatePayload> = {
                label: newTitle,
            };

            this.procedureService
                .updateProcedure(this.currentProcedure.id, payload)
                .subscribe({
                    next: (response) => {
                        this.procedureLabel = newTitle;
                        this.isEditingTitle = false;
                        this.isSaving = false;

                        // Show success notification
                        this.notificationService.showSuccess(
                            'Procedure title updated successfully'
                        );

                        // Emit the updated procedure to parent component
                        this.procedureCreated.emit(response);
                    },
                    error: (error) => {
                        console.error('Failed to update procedure:', error);
                        this.isSaving = false;

                        // Show error notification
                        this.notificationService.showError(
                            'Failed to update procedure title'
                        );
                    },
                });
        } else {
            // Create new procedure
            const payload: ProcedureUpdatePayload = {
                label: newTitle,
                taskApprovalMethod: 'atLeastOne',
                updateText: '',
                infoText: '',
            };

            this.procedureService.createProcedure(payload).subscribe({
                next: (response) => {
                    this.procedureLabel = newTitle;
                    this.isEditingTitle = false;
                    this.isSaving = false;

                    // Show success notification
                    this.notificationService.showSuccess(
                        'Procedure created successfully'
                    );

                    // Emit the created procedure to parent component
                    this.procedureCreated.emit(response);
                },
                error: (error) => {
                    console.error('Failed to create procedure:', error);
                    this.isSaving = false;

                    // Show error notification
                    this.notificationService.showError(
                        'Failed to create procedure'
                    );
                },
            });
        }
    }

    cancelEdit() {
        this.isEditingTitle = false;
        this.editedTitle = this.title; // Reset to original title
    }
}
