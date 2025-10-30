import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    DragDropModule,
    CdkDragDrop,
    moveItemInArray,
} from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';

interface FieldTemplate {
    type: string;
    label: string;
    icon: string;
    defaultConfig: any;
}

@Component({
    selector: 'app-input-elements-section',
    standalone: true,
    imports: [CommonModule, DragDropModule, MatIconModule],
    templateUrl: './input-elements-section.component.html',
    styleUrls: ['./input-elements-section.component.css'],
})
export class InputElementsSectionComponent {
    @Input() isExpanded: boolean = true;
    @Input() loading: boolean = false;
    @Input() fieldTemplates: FieldTemplate[] = [];
    @Output() toggleExpanded = new EventEmitter<void>();
    @Output() fieldDropped = new EventEmitter<CdkDragDrop<any[]>>();

    onToggleExpanded(): void {
        this.toggleExpanded.emit();
    }

    onDrop(event: CdkDragDrop<any[]>): void {
        this.fieldDropped.emit(event);
    }
}
