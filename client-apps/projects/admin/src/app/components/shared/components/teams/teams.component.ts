import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, OnDestroy, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProcedureService, ProcedureTeam } from '../../../../services/procedure.service';
import { NotificationService } from '../../../../services/notification.service';
import { ProcedureDataService } from '../../../../services/procedure-data.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

interface Group {
    id: string;
    name: string;
    icon: string;
    count: number;
}

@Component({
    selector: 'app-teams',
    templateUrl: './teams.component.html',
    styleUrls: ['./teams.component.css'],
    imports: [FormsModule, CommonModule],
    standalone: true,
})
export class TeamsComponent implements OnInit, OnDestroy, OnChanges {
    @Input() title: String = 'Teams (recipients)';
    @Input() titleClass = 'text-base text-body-default';
    @Input() procedureId?: string;
    @Input() disabled: boolean = false;
    @Output() teamsChanged = new EventEmitter<string[]>();

    // All available groups (for dropdown/search) - will be populated from API
    allGroups: Group[] = [];

    // Selected groups (shown as chips) - these are the groups assigned to the procedure
    selectedGroups: Group[] = [];

    // Procedure groups from API
    procedureGroups: ProcedureTeam[] = [];

    // Search & dropdown logic
    groupSearch: string = '';
    filteredGroups: Group[] = [];
    showDropdown: boolean = false;

    private subscription = new Subscription();

    constructor(
        private route: ActivatedRoute,
        private procedureService: ProcedureService,
        private notificationService: NotificationService,
        private procedureDataService: ProcedureDataService
    ) {}

    ngOnInit() {
        // If we have a procedure ID and it's not 'create', load the groups
        if (this.procedureId && this.procedureId !== 'create') {
            this.loadProcedureGroups();
        }
    }

    ngOnChanges(changes: SimpleChanges) {
        // Handle procedureId changes
        if (changes['procedureId'] && !changes['procedureId'].firstChange) {
            const newProcedureId = changes['procedureId'].currentValue;
            const previousProcedureId = changes['procedureId'].previousValue;

            // If procedure ID changed from 'create' to a real ID, or to a different ID
            if (newProcedureId && newProcedureId !== 'create' && newProcedureId !== previousProcedureId) {
                this.loadProcedureGroups();
            } else if (newProcedureId === 'create' || !newProcedureId) {
                // Clear groups if switching to create mode or no procedure ID
                this.selectedGroups = [];
                this.procedureGroups = [];
                this.filterGroups();
            }
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    loadProcedureGroups() {
        if (!this.procedureId || this.procedureId === 'create') {
            return;
        }

        console.log('Loading groups for procedure:', this.procedureId);

        this.subscription.add(
            this.procedureService.getProcedureTeams(this.procedureId).subscribe({
                next: (apiGroups) => {
                    console.log('API response - procedure groups:', apiGroups);
                    this.procedureGroups = apiGroups;

                    // Convert API ProcedureTeam objects to Group objects for display
                    this.selectedGroups = apiGroups.map(pt => ({
                        id: pt.group.id.toString(),
                        name: pt.group.name,
                        icon: 'users', // Default icon since backend doesn't provide one
                        count: 0
                    }));

                    console.log('Converted groups for display:', this.selectedGroups);

                    // Notify the procedure data service about the teams
                    this.procedureDataService.setCurrentTeams(apiGroups);

                    // For now, we'll use a default set of available groups
                    // In a real implementation, you might want to fetch all available groups from a separate API endpoint
                    this.allGroups = [
                        { id: '1', name: 'Supervisors', icon: 'users', count: 0 },
                        { id: '2', name: 'Head of Departments', icon: 'users', count: 0 },
                        { id: '3', name: 'Design Team', icon: 'users', count: 0 },
                        { id: '4', name: 'Product Management', icon: 'users', count: 0 },
                        { id: '5', name: 'Engineering Team', icon: 'users', count: 0 },
                        { id: '6', name: 'Safety Committee', icon: 'users', count: 0 },
                        { id: '7', name: 'Quality Assurance', icon: 'users', count: 0 },
                        { id: '8', name: 'Operations', icon: 'users', count: 0 }
                    ];

                    console.log('Available groups for dropdown:', this.allGroups);
                    this.filterGroups();
                },
                error: (error) => {
                    console.error('Error loading procedure groups:', error);
                    this.notificationService.showError('Failed to load procedure groups');
                    // Clear teams in data service on error
                    this.procedureDataService.setCurrentTeams([]);
                }
            })
        );
    }

    filterGroups(): void {
        const searchLower = this.groupSearch.toLowerCase();
        this.filteredGroups = this.allGroups.filter(
            (group) =>
                group.name.toLowerCase().includes(searchLower) &&
                !this.selectedGroups.some((g) => g.id === group.id)
        );
    }

    selectGroup(group: Group): void {
        if (!this.procedureId || this.procedureId === 'create') {
            this.notificationService.showError('Please save the procedure first before adding groups');
            return;
        }

        if (!this.selectedGroups.some((g) => g.id === group.id)) {
            // Add group to procedure via API
            this.subscription.add(
                this.procedureService.addTeamToProcedure(this.procedureId, group.id).subscribe({
                    next: (procedureGroup) => {
                        this.selectedGroups.push(group);

                        // Create a ProcedureTeam object to add to the data service
                        const newProcedureTeam: ProcedureTeam = {
                            id: procedureGroup.id || Date.now().toString(),
                            procedureId: this.procedureId ? parseInt(this.procedureId) : 0,
                            groupId: parseInt(group.id),
                            group: {
                                id: parseInt(group.id),
                                name: group.name,
                                createdAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                                isDeleted: false,
                                updatedBy: null,
                                createdBy: null
                            },
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString(),
                            isDeleted: false,
                            updatedBy: null,
                            createdBy: null
                        };

                        // Notify the procedure data service about the new team
                        this.procedureDataService.addTeam(newProcedureTeam);

                        this.notificationService.showSuccess(`Group "${group.name}" added successfully`);
                        this.filterGroups();
                    },
                    error: (error) => {
                        console.error('Error adding group to procedure:', error);
                        this.notificationService.showError('Failed to add group to procedure');
                    }
                })
            );
        }
        this.groupSearch = '';
        this.showDropdown = false;
    }

    removeGroup(group: Group) {
        if (this.disabled) return;

        console.log('Removing group:', group);

        // Remove from selected groups
        this.selectedGroups = this.selectedGroups.filter(g => g.id !== group.id);

        // Emit the updated team IDs
        this.emitTeamChanges();

        // TODO: In a real implementation, you would also remove the team from the backend
        // this.procedureService.removeProcedureTeam(this.procedureId, parseInt(group.id)).subscribe({
        //     next: () => {
        //         console.log('Team removed from procedure');
        //         this.notificationService.showSuccess('Team removed successfully');
        //     },
        //     error: (error) => {
        //         console.error('Error removing team:', error);
        //         this.notificationService.showError('Failed to remove team');
        //     }
        // });
    }

    // Emit team changes
    private emitTeamChanges() {
        const teamIds = this.selectedGroups.map(group => group.id);
        console.log('Emitting team changes:', teamIds);
        this.teamsChanged.emit(teamIds);
    }

    addNewGroup(): void {
        const trimmed = this.groupSearch.trim();
        if (!trimmed) return;

        if (!this.procedureId || this.procedureId === 'create') {
            this.notificationService.showError('Please save the procedure first before adding groups');
            return;
        }

        const newGroup: Group = {
            id: Date.now().toString(),
            name: trimmed,
            icon: 'users', // default icon
            count: 0,
        };

        // Add new group to procedure via API
        this.subscription.add(
            this.procedureService.addTeamToProcedure(this.procedureId, newGroup.id).subscribe({
                next: (procedureGroup) => {
                    this.selectedGroups.push(newGroup);

                    // Create a ProcedureTeam object to add to the data service
                    const newProcedureTeam: ProcedureTeam = {
                        id: procedureGroup.id || Date.now().toString(),
                        procedureId: this.procedureId ? parseInt(this.procedureId) : 0,
                        groupId: parseInt(newGroup.id),
                        group: {
                            id: parseInt(newGroup.id),
                            name: newGroup.name,
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString(),
                            isDeleted: false,
                            updatedBy: null,
                            createdBy: null
                        },
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        isDeleted: false,
                        updatedBy: null,
                        createdBy: null
                    };

                    // Notify the procedure data service about the new team
                    this.procedureDataService.addTeam(newProcedureTeam);

                    // Emit the updated team IDs
                    this.emitTeamChanges();

                    this.notificationService.showSuccess(`Group "${newGroup.name}" added successfully`);
                    this.filterGroups();
                },
                error: (error) => {
                    console.error('Error adding new group to procedure:', error);
                    this.notificationService.showError('Failed to add new group to procedure');
                }
            })
        );

        this.groupSearch = '';
        this.showDropdown = false;
    }
}
