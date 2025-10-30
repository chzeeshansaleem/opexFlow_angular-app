import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ProcedureHeaderComponent } from '../../layout/procedure-header/procedure-header.component';
import {
    ProcedureService,
    Procedure,
    ProcedureUpdatePayload,
} from '../../../services/procedure.service';
import { ProcedureDataService } from '../../../services/procedure-data.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-procedure-container',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ProcedureHeaderComponent,
    ],
    templateUrl: './procedure-container.component.html',
    styleUrl: './procedure-container.component.css',
})
export class ProcedureContainerComponent implements OnInit, OnDestroy {
    procedure: Procedure | null = null;
    loading = false;
    isCreateMode = false;
    collaborators: any[] = [];
    private subscription = new Subscription();

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private procedureService: ProcedureService,
        private procedureDataService: ProcedureDataService
    ) {}

    ngOnInit() {
        this.subscription.add(
            this.route.url.subscribe((urlSegments) => {
                const isCreateRoute = urlSegments.some(
                    (segment) => segment.path === 'create'
                );

                if (isCreateRoute) {
                    this.isCreateMode = true;
                    this.initializeCreateMode();
                } else {
                    this.isCreateMode = false;
                    this.loadProcedureFromParams();
                }
            })
        );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
        this.procedureDataService.clearCurrentProcedure();
    }

    private initializeCreateMode() {
        // Create an empty procedure object for create mode
        const emptyProcedure: Procedure = {
            id: '',
            label: '',
            taskApprovalMethod: 'atLeastOne',
            updateText: '',
            infoText: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        this.procedure = emptyProcedure;
        this.procedureDataService.setCurrentProcedure(emptyProcedure);
        this.loading = false;
    }

    private loadProcedureFromParams() {
        this.subscription.add(
            this.route.params.subscribe((params) => {
                const procedureId = params['id'];
                if (procedureId && procedureId !== 'create') {
                    this.loadProcedure(procedureId);
                } else {
                    // If no valid ID, initialize with empty procedure
                    this.initializeCreateMode();
                }
            })
        );
    }

    loadProcedure(procedureId: string) {
        this.loading = true;

        this.procedureService.getProcedure(procedureId).subscribe({
            next: (procedure) => {
                this.procedure = procedure;
                this.procedureDataService.setCurrentProcedure(procedure);
                this.loading = false;
            },
            error: (err) => {
                console.warn(
                    'ProcedureContainer: Could not load procedure, redirecting to home:',
                    err
                );
                this.loading = false;
                // Redirect to home instead of showing error
                this.router.navigate(['/home']);
            },
        });
    }

    onProcedureCreated(createdProcedure: Procedure) {
        // Update the local procedure object
        this.procedure = createdProcedure;
        this.procedureDataService.setCurrentProcedure(createdProcedure);

        // Exit create mode
        this.isCreateMode = false;

        // Navigate to the new procedure with ID
        this.router.navigate(['/procedure', createdProcedure.id]);
    }

    onCollaboratorsChanged(collaborators: any[]) {
        this.collaborators = collaborators;
    }

    createNewProcedure() {
        this.router.navigate(['/procedure/create']);
    }

    goBack() {
        if (this.isCreateMode) {
            // If in create mode, ask for confirmation before going back
            if (
                confirm(
                    'Are you sure you want to cancel creating this procedure? All unsaved changes will be lost.'
                )
            ) {
                this.router.navigate(['/home']);
            }
        } else {
            this.router.navigate(['/home']);
        }
    }

    cancelCreate() {
        this.router.navigate(['/home']);
    }

    formatDate(dateString: string): string {
        if (!dateString) return 'Unknown';

        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return 'Invalid date';

            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
        } catch (error) {
            return 'Invalid date';
        }
    }
}
