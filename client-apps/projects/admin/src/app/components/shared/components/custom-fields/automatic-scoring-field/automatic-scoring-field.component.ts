import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {
    DragDropModule,
    CdkDragDrop,
    moveItemInArray,
} from '@angular/cdk/drag-drop';

import {
    FormField,
    AutomaticScoringFieldConfig,
    ScoringItem,
} from '../field.interface';
import { AutomaticScoreListComponent } from './automatic-score-list/automatic-score-list.component';

@Component({
    selector: 'app-automatic-scoring-field',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatIconModule,
        MatButtonModule,
        MatMenuModule,
        MatInputModule,
        MatFormFieldModule,
        DragDropModule,
        AutomaticScoreListComponent,
    ],
    templateUrl: './automatic-scoring-field.component.html',
    styleUrl: './automatic-scoring-field.component.css',
})
export class AutomaticScoringFieldComponent implements OnInit {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();

    ngOnInit() {
        if (this.isAutomaticScoringField(this.field)) {
            // Initialize default values if not set
            if (!this.field.scoringItems) {
                this.field.scoringItems = [];
            }
            if (!this.field.maxTotal) {
                this.field.maxTotal = 30;
            }
            if (!this.field.minTotal) {
                this.field.minTotal = 5;
            }
            this.onFieldChange();
        }
    }

    isAutomaticScoringField(
        field: FormField
    ): field is AutomaticScoringFieldConfig {
        return field.type === 'automatic_scoring';
    }

    onFieldChange() {
        this.fieldChange.emit(this.field);
    }

    addNewScoringItem() {
        if (this.isAutomaticScoringField(this.field)) {
            const newItem: ScoringItem = {
                id: `scoring_${Date.now()}`,
                criterion: 'New criterion',
                yesScore: 5,
                noScore: 5,
                yesChecked: true,
                noChecked: true,
                maybeChecked: false,
            };

            this.field.scoringItems = [
                ...(this.field.scoringItems || []),
                newItem,
            ];
            this.onFieldChange();
        }
    }

    removeScoringItem(index: number) {
        if (this.isAutomaticScoringField(this.field)) {
            this.field.scoringItems?.splice(index, 1);
            this.onFieldChange();
        }
    }

    onScoringItemChange(item: ScoringItem, index: number) {
        if (this.isAutomaticScoringField(this.field)) {
            this.field.scoringItems![index] = item;
            this.onFieldChange();
        }
    }

    onDrop(event: CdkDragDrop<ScoringItem[]>) {
        if (
            this.isAutomaticScoringField(this.field) &&
            this.field.scoringItems &&
            this.field.scoringItems.length > 0
        ) {
            const items = this.field.scoringItems;
            moveItemInArray(items, event.previousIndex, event.currentIndex);
            this.onFieldChange();
        }
    }
}
