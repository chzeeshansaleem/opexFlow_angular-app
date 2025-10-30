import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-form-creation-navigation',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule],
    templateUrl: './form-creation-navigation.component.html',
})
export class FormCreationNavigationComponent {
    @Input() steps: number[] = [1, 2, 3, 4];
    @Input() currentStep = 1;
    @Input() formType = 'Step';
    @Input() formRoute: string = '';
    @Input() stepLabels: { [key: number]: string } = {};
    @Output() stepChanged = new EventEmitter<number>();
    @Output() previewClicked = new EventEmitter<void>();

    constructor(private router: Router) {}

    routeMap: { [key: string]: string[] } = {
        'training-form': ['information', 'content', 'confirmation'],
        'task-form': ['information', 'prerequisite', 'content', 'confirmation'],
    };

    isCompleted(step: number): boolean {
        return step < this.currentStep;
    }

    isActive(step: number): boolean {
        return step === this.currentStep;
    }

    getStepStatusClass(step: number): string {
        if (this.isCompleted(step)) {
            return 'bg-gray-500 text-white'; // Completed - green with tick
        } else if (this.isActive(step)) {
            return 'bg-ui-primary text-white'; // Current - primary color
        } else {
            return 'bg-gray-200 text-gray-600'; // Future - light gray
        }
    }

    getStepTextClass(step: number): string {
        if (this.isCompleted(step)) {
            return 'text-link-muted'; // Completed - light gray text
        } else if (this.isActive(step)) {
            return 'text-gray-900 font-medium'; // Current - dark text
        } else {
            return 'text-link-muted'; // Future - medium gray text
        }
    }

    getStepBorderClass(step: number): string {
        if (this.isCompleted(step)) {
            return 'bg-link-color'; // Completed - gray border
        } else if (this.isActive(step)) {
            return 'bg-ui-primary'; // Current - primary border
        } else {
            return 'bg-link-color'; // Future - no border
        }
    }

    selectStep(step: number) {
        this.stepChanged.emit(step);
        const route = this.getRouteForStep(step);
        this.router.navigate([`/${this.formRoute}`, route]);
    }

    getRouteForStep(step: number): string {
        const routes = this.routeMap[this.formRoute] || [];
        return routes[step - 1] || 'information';
    }

    preview() {
        this.previewClicked.emit();
    }

    getStepWidthClass(): string {
        const stepCount = this.steps.length;

        // Dynamic width classes based on number of steps - optimized for full width
        if (stepCount <= 3) {
            return 'min-w-[160px] sm:min-w-[180px] lg:min-w-[200px] flex-1';
        } else if (stepCount === 4) {
            return 'min-w-[140px] sm:min-w-[160px] lg:min-w-[180px] flex-1';
        } else if (stepCount === 5) {
            return 'min-w-[120px] sm:min-w-[140px] lg:min-w-[160px] flex-1';
        } else {
            // For 6+ steps, use smaller widths but still flexible
            return 'min-w-[100px] sm:min-w-[120px] lg:min-w-[140px] flex-1';
        }
    }
}
