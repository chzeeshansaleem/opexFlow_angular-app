import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { TrainingStep } from '../../../core/enum/training-steps.enum';
import { FormCreationNavigationComponent } from '../../shared/components/form-creation-navigation/form-creation-navigation.component';
import { FormFooterButtonsComponent } from '../../shared/components/form-footer-buttons/form-footer-buttons.component';

@Component({
    selector: 'app-create-training',
    imports: [
        CommonModule,
        FormsModule,
        FormCreationNavigationComponent,
        FormFooterButtonsComponent,

        RouterOutlet,
    ],
    templateUrl: './create-training.component.html',
    styleUrl: './create-training.component.css',
})
export class CreateTrainingComponent {
    currentStep = TrainingStep.Information;
    stepLabels: { [key: number]: string } = {
        [TrainingStep.Information]: 'Information',
        [TrainingStep.Content]: 'Content',
        [TrainingStep.Confirmation]: 'Confirmation',
    };
    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {}

    ngOnInit() {
        this.route.firstChild?.url.subscribe((segments) => {
            const path = segments[0]?.path;
            this.currentStep = this.getStepFromPath(path);
        });
    }

    getStepFromPath(path: string): number {
        switch (path) {
            case 'information':
                return TrainingStep.Information;
            case 'content':
                return TrainingStep.Content;
            case 'confirmation':
                return TrainingStep.Confirmation;
            default:
                return TrainingStep.Information;
        }
    }
    onStepChanged(step: number) {
        this.currentStep = step;
    }

    onPreviewClicked() {
        console.log('Preview clicked');
    }

    saveDraft() {
        console.log('Saving draft...');
    }

    continue() {
        if (this.currentStep < TrainingStep.Confirmation) {
            this.currentStep++;
            this.navigateToStep(this.currentStep);
        }
    }

    private navigateToStep(step: number) {
        let route: string;
        switch (step) {
            case TrainingStep.Information:
                route = 'information';
                break;
            case TrainingStep.Content:
                route = 'content';
                break;
            case TrainingStep.Confirmation:
                route = 'confirmation';
                break;
            default:
                route = 'information';
        }
        this.router.navigate([`/training-form/${route}`]);
    }
}
