import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { DragDropModule } from '@angular/cdk/drag-drop';

import { ScoringItem } from '../../field.interface';

export interface ScoringOption {
    label: string;
    checked: boolean;
    score: number | null;
}

@Component({
    selector: 'app-automatic-score-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatCheckboxModule,
        MatInputModule,
        MatFormFieldModule,
        MatButtonModule,
        MatMenuModule,
        MatIconModule,
        DragDropModule,
    ],
    templateUrl: './automatic-score-list.component.html',
    styleUrl: './automatic-score-list.component.css',
})
export class AutomaticScoreListComponent {
    @Input() scoringItem!: ScoringItem;
    @Input() index!: number;
    @Output() itemChange = new EventEmitter<ScoringItem>();
    @Output() removeItem = new EventEmitter<number>();
    @Output() addNewRow = new EventEmitter<void>();

    scoringOptions: ScoringOption[] = [
        { label: 'Yes', checked: false, score: 0 },
        { label: 'No', checked: false, score: 0 },
        { label: 'Maybe', checked: false, score: 0 },
    ];

    instructions: string = '';

    ngOnInit() {
        // Initialize scoring options from existing data
        this.scoringOptions[0].checked = this.scoringItem.yesChecked;
        this.scoringOptions[0].score = this.scoringItem.yesScore;
        this.scoringOptions[1].checked = this.scoringItem.noChecked;
        this.scoringOptions[1].score = this.scoringItem.noScore;
        this.scoringOptions[2].checked = this.scoringItem.maybeChecked;
        this.scoringOptions[2].score = this.scoringItem.maybeScore || 0;
    }

    onCriterionChange(criterion: string) {
        this.scoringItem.criterion = criterion;
        this.itemChange.emit(this.scoringItem);
    }

    onInstructionsChange(instructions: string) {
        this.instructions = instructions;
        // You can emit this to parent component if needed
    }

    onOptionLabelChange(index: number, label: string) {
        this.scoringOptions[index].label = label;
        this.updateScoringItem();
    }

    onOptionChange(index: number, checked: boolean, score: number | null) {
        this.scoringOptions[index].checked = checked;
        this.scoringOptions[index].score = score;
        this.updateScoringItem();
    }

    onScoreChange(index: number, score: number | null) {
        this.scoringOptions[index].score = score;
        this.updateScoringItem();
    }

    onScoreInputChange(index: number, event: Event) {
        const target = event.target as HTMLInputElement;
        const value = target.value;
        const score = value ? +value : null;
        this.onScoreChange(index, score);
    }

    private updateScoringItem() {
        this.scoringItem.yesChecked = this.scoringOptions[0]?.checked || false;
        this.scoringItem.yesScore = this.scoringOptions[0]?.score ?? 0;
        this.scoringItem.noChecked = this.scoringOptions[1]?.checked || false;
        this.scoringItem.noScore = this.scoringOptions[1]?.score ?? 0;
        this.scoringItem.maybeChecked =
            this.scoringOptions[2]?.checked || false;
        this.scoringItem.maybeScore = this.scoringOptions[2]?.score ?? 0;

        this.itemChange.emit(this.scoringItem);
    }

    addNewOption() {
        this.scoringOptions.push({ label: '', checked: false, score: null });
    }

    removeOption(index: number) {
        if (this.scoringOptions.length > 1) {
            this.scoringOptions.splice(index, 1);
            this.updateScoringItem();
        }
    }

    onAddNewRow() {
        this.addNewRow.emit();
    }

    onRemove() {
        this.removeItem.emit(this.index);
    }
}
