import { CommonModule } from '@angular/common';
import {
    Component,
    OnInit,
    OnDestroy,
    ViewChild,
    Output,
    EventEmitter,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { CollaboratorsComponent } from '../../../shared/components/collaborators/collaborators.component';
import { TagsComponent } from '../../../shared/components/tags/tags.component';
import { TeamsComponent } from '../../../shared/components/teams/teams.component';
import { SubmittedReportsComponent } from '../procedure/submitted-reports/submitted-reports.component';
import { SummaryInfoComponent } from '../procedure/summary-info/summary-info.component';
import { SummaryUpdateComponent } from '../procedure/summary-update/summary-update.component';
import { ProcedureDataService } from '../../../../services/procedure-data.service';
import {
    ProcedureService,
    Procedure,
} from '../../../../services/procedure.service';
import { NotificationService } from '../../../../services/notification.service';
import { CollaboratorsStateService } from '../../../../services/collaborators-state.service';
import { Subscription } from 'rxjs';

interface Collaborator {
    id: string;
    name: string;
    email: string;
    avatar: string;
    initials: string;
    color: string;
}

interface Tag {
    id: string;
    name: string;
    count: number;
    color: string;
}

@Component({
    selector: 'app-summary',
    standalone: true,
    imports: [
        FormsModule,
        CommonModule,
        RouterModule,
        TagsComponent,
        TeamsComponent,
        SummaryInfoComponent,
        SummaryUpdateComponent,
        CollaboratorsComponent,
        SubmittedReportsComponent,
    ],
    templateUrl: './summary.component.html',
    styleUrl: './summary.component.css',
})
export class SummaryComponent implements OnInit, OnDestroy {
    @ViewChild(SummaryUpdateComponent)
    summaryUpdateComponent!: SummaryUpdateComponent;
    @ViewChild(SummaryInfoComponent)
    summaryInfoComponent!: SummaryInfoComponent;
    @Output() collaboratorsChanged = new EventEmitter<any[]>();

    procedure: Procedure | null = null;
    updateText = '';
    infoText = '';
    searchText = '';
    isProcedureSaved = false;
    private subscription = new Subscription();
    private isUpdating = false; // Flag to prevent circular updates
    private updateSubject = new Subject<{
        field: 'updateText' | 'infoText';
        value: string;
    }>();

    constructor(
        private procedureDataService: ProcedureDataService,
        private procedureService: ProcedureService,
        private notificationService: NotificationService,
        private collaboratorsStateService: CollaboratorsStateService
    ) {}

    ngOnInit() {
        this.subscription.add(
            this.procedureDataService.currentProcedure$.subscribe(
                (procedure) => {
                    // Prevent circular updates
                    if (this.isUpdating) {
                        return;
                    }

                    if (procedure) {
                        this.procedure = procedure;
                        this.updateText = procedure.updateText || '';
                        this.infoText = procedure.infoText || '';
                        this.isProcedureSaved = !!procedure.id;

                        // Set the original text for both components after view is initialized
                        setTimeout(() => {
                            if (this.summaryUpdateComponent) {
                                this.summaryUpdateComponent.setOriginalText(
                                    this.updateText
                                );
                            }
                            if (this.summaryInfoComponent) {
                                // Assuming SummaryInfoComponent has a similar method
                                // this.summaryInfoComponent.setOriginalText(this.infoText);
                            }
                        }, 0);
                    } else {
                        this.procedure = null;
                        this.updateText = '';
                        this.infoText = '';
                        this.isProcedureSaved = false;
                    }
                }
            )
        );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    onUpdateTextChange(value: string) {
        // Only update if the value actually changed to prevent circular updates
        if (this.updateText !== value) {
            this.isUpdating = true;
            this.updateText = value;

            // Update the procedure data service (but don't save to API yet)
            if (this.procedure) {
                this.procedure.updateText = value;
                this.procedureDataService.setCurrentProcedure(this.procedure);
            }

            // Reset the flag after a short delay
            setTimeout(() => {
                this.isUpdating = false;
            }, 0);
        }
    }

    onInfoTextChange(value: string) {
        if (!this.isProcedureSaved) {
            // Don't allow editing until procedure is saved
            return;
        }

        // Only update if the value actually changed to prevent circular updates
        if (this.infoText !== value) {
            this.isUpdating = true;
            this.infoText = value;

            // Update the procedure data service (but don't save to API yet)
            if (this.procedure) {
                this.procedure.infoText = value;
                this.procedureDataService.setCurrentProcedure(this.procedure);
            }

            // Reset the flag after a short delay
            setTimeout(() => {
                this.isUpdating = false;
            }, 0);
        }
    }

    // Called when user clicks save button in info component
    onSaveInfo(value: string) {
        if (!this.isProcedureSaved) {
            return;
        }

        this.saveProcedureUpdate('infoText', value);
    }

    // Called when user clicks send button in update component
    onSaveUpdate(value: string) {
        if (!this.procedure?.id || this.procedure.id === '') {
            this.notificationService.showError(
                'Please save the procedure title first before adding updates'
            );
            return;
        }

        this.saveProcedureUpdate('updateText', value);
    }

    // Called when tags are changed
    onTagsChange(tagIds: number[]) {
        // Tags are now handled directly by the tags component via API calls
        // No need to save procedure update for tags
        console.log('Tags changed:', tagIds);
    }

    // Called when collaborators are changed
    onCollaboratorsChanged(collaborators: any[]) {
        // This method is called when collaborators are added/removed
        // The actual API calls are handled in the collaborators component
        console.log('Collaborators changed:', collaborators);
        this.collaboratorsStateService.updateCollaborators(collaborators);
    }

    // Get procedure ID as number for collaborators component
    getProcedureId(): number | undefined {
        return this.procedure?.id ? parseInt(this.procedure.id) : undefined;
    }

    private saveProcedureUpdate(
        field: 'updateText' | 'infoText',
        value: string
    ) {
        if (!this.procedure?.id) {
            return;
        }

        const payload: any = {};
        payload[field] = value;

        this.procedureService
            .updateProcedure(this.procedure.id, payload)
            .subscribe({
                next: (updatedProcedure) => {
                    // Update local procedure with server response
                    this.procedure = updatedProcedure;
                    this.procedureDataService.setCurrentProcedure(
                        updatedProcedure
                    );

                    // Update local variables with server response
                    if (field === 'updateText') {
                        this.updateText = updatedProcedure.updateText || '';
                    } else if (field === 'infoText') {
                        this.infoText = updatedProcedure.infoText || '';
                    }

                    // Show success notification
                    let fieldName = '';
                    if (field === 'updateText') fieldName = 'update text';
                    else if (field === 'infoText') fieldName = 'information';
                    this.notificationService.showSuccess(
                        `${fieldName} updated successfully`
                    );
                },
                error: (error) => {
                    // Show error notification
                    let fieldName = '';
                    if (field === 'updateText') fieldName = 'update text';
                    else if (field === 'infoText') fieldName = 'information';
                    this.notificationService.showError(
                        `Failed to update ${fieldName}`
                    );

                    // Revert the change in UI
                    if (this.procedure) {
                        if (field === 'updateText') {
                            this.updateText = this.procedure.updateText || '';
                        } else if (field === 'infoText') {
                            this.infoText = this.procedure.infoText || '';
                        }
                    }
                },
            });
    }

    collaborators: Collaborator[] = [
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
            color: '#8b5cf6',
        },
        {
            id: '5',
            name: 'Tablet Hovis',
            email: 'tablet.hovis@leanix.com',
            avatar: '',
            initials: 'TH',
            color: '#3b82f6',
        },
        {
            id: '6',
            name: 'Adele Rogers',
            email: 'adele@leanix.com',
            avatar: '',
            initials: 'AR',
            color: '#10b981',
        },
    ];

    tags: Tag[] = [
        { id: '1', name: 'Maximo', count: 3, color: '#8b5cf6' },
        { id: '2', name: 'Defect Handling', count: 5, color: '#3b82f6' },
        { id: '3', name: 'Defect Handling', count: 3, color: '#6b7280' },
        { id: '4', name: 'Quiz', count: 2, color: '#8b5cf6' },
        { id: '5', name: 'SJ', count: 1, color: '#6b7280' },
        { id: '6', name: 'Sandbox', count: 2, color: '#6b7280' },
    ];
}
