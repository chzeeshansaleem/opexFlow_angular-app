import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    DragDropModule,
    CdkDragDrop,
    moveItemInArray,
} from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';

interface ProcedureTask {
    id: string;
    label: string;
    icon: string;
    type: string;
}

@Component({
    selector: 'app-procedures-task-section',
    standalone: true,
    imports: [CommonModule, DragDropModule, MatIconModule],
    templateUrl: './procedures-task-section.component.html',
    styleUrls: ['./procedures-task-section.component.css'],
})
export class ProceduresTaskSectionComponent {
    @Input() isExpanded: boolean = false;
    @Input() procedures: ProcedureTask[] = [];
    @Output() toggleExpanded = new EventEmitter<void>();
    @Output() procedureDropped = new EventEmitter<CdkDragDrop<any[]>>();

    onToggleExpanded(): void {
        this.toggleExpanded.emit();
    }

    onDrop(event: CdkDragDrop<any[]>): void {
        this.procedureDropped.emit(event);
    }
}
