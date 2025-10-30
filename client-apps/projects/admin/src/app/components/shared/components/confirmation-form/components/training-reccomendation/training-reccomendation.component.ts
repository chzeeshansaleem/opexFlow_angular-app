import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CollaboratorsComponent } from '../../../collaborators/collaborators.component';

@Component({
    selector: 'app-training-reccomendation',
    imports: [FormsModule, CommonModule, CollaboratorsComponent],
    templateUrl: './training-reccomendation.component.html',
    styleUrl: './training-reccomendation.component.css',
})
export class TrainingReccomendationComponent {
    @Input() trainingRecommendationData: string[] = [];
    @Output() trainingRecommendationChange = new EventEmitter<string[]>();

    ngOnInit() {
        // If training recommendation data is provided, populate the form
        if (this.trainingRecommendationData && this.trainingRecommendationData.length > 0) {
            this.populateFormWithData(this.trainingRecommendationData);
        }
    }

    ngOnChanges(changes: any) {
        // Handle changes to trainingRecommendationData input
        if (changes.trainingRecommendationData && changes.trainingRecommendationData.currentValue) {
            this.populateFormWithData(changes.trainingRecommendationData.currentValue);
        }
    }

    // Populate form with existing data
    private populateFormWithData(data: string[]) {
        console.log('Populating training recommendation form with data:', data);
        // The collaborators component will handle the data population
        // We just need to emit the change to notify the parent
        this.trainingRecommendationChange.emit(data);
    }

    // Handle collaborators changes and emit user IDs
    onCollaboratorsChanged(collaborators: any[]) {
        console.log('Training recommendation collaborators changed:', collaborators);
        // Extract user IDs from collaborators
        const userIds = collaborators.map(collab => collab.id);
        this.trainingRecommendationChange.emit(userIds);
    }
}
