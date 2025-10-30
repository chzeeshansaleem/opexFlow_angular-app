import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CollaboratorsComponent } from '../../../collaborators/collaborators.component';
import { TeamsComponent } from '../../../teams/teams.component';

@Component({
    selector: 'app-approval-request',
    imports: [CollaboratorsComponent],
    templateUrl: './approval-request.component.html',
    styleUrl: './approval-request.component.css',
})
export class ApprovalRequestComponent {
    @Input() approvalRequestData: string[] = [];
    @Output() approvalRequestChange = new EventEmitter<string[]>();

    ngOnInit() {
        // If approval request data is provided, populate the form
        if (this.approvalRequestData && this.approvalRequestData.length > 0) {
            this.populateFormWithData(this.approvalRequestData);
        }
    }

    ngOnChanges(changes: any) {
        // Handle changes to approvalRequestData input
        if (changes.approvalRequestData && changes.approvalRequestData.currentValue) {
            this.populateFormWithData(changes.approvalRequestData.currentValue);
        }
    }

    // Populate form with existing data
    private populateFormWithData(data: string[]) {
        console.log('Populating approval request form with data:', data);
        // The collaborators component will handle the data population
        // We just need to emit the change to notify the parent
        this.approvalRequestChange.emit(data);
    }

    // Handle collaborators changes and emit user IDs
    onCollaboratorsChanged(collaborators: any[]) {
        console.log('Approval request collaborators changed:', collaborators);
        // Extract user IDs from collaborators
        const userIds = collaborators.map(collab => collab.id);
        this.approvalRequestChange.emit(userIds);
    }
}
