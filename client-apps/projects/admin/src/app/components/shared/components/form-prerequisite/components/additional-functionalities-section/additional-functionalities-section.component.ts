import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    DragDropModule,
    CdkDragDrop,
    moveItemInArray,
} from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';

interface AdditionalFunctionality {
    id: string;
    label: string;
    icon: string;
    type: string;
}

@Component({
    selector: 'app-additional-functionalities-section',
    standalone: true,
    imports: [CommonModule, DragDropModule, MatIconModule],
    templateUrl: './additional-functionalities-section.component.html',
    styleUrls: ['./additional-functionalities-section.component.css'],
})
export class AdditionalFunctionalitiesSectionComponent {
    @Input() isExpanded: boolean = false;
    @Input() functionalities: AdditionalFunctionality[] = [];
    @Output() toggleExpanded = new EventEmitter<void>();
    @Output() functionalityDropped = new EventEmitter<CdkDragDrop<any[]>>();

    onToggleExpanded(): void {
        this.toggleExpanded.emit();
    }

    onDrop(event: CdkDragDrop<any[]>): void {
        this.functionalityDropped.emit(event);
    }
}
