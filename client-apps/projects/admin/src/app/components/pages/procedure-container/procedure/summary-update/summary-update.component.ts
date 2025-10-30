import {
    Component,
    Input,
    Output,
    EventEmitter,
    OnInit,
    OnChanges,
    SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PickerComponent } from '@ctrl/ngx-emoji-mart';
import { ProcedureService } from 'projects/admin/src/app/services/procedure.service';

@Component({
    selector: 'app-summary-update',
    standalone: true,
    imports: [CommonModule, FormsModule, PickerComponent],
    templateUrl: './summary-update.component.html',
    styleUrl: './summary-update.component.css',
})
export class SummaryUpdateComponent implements OnInit, OnChanges {
    @Input() updateText: string = '';
    @Output() updateTextChange = new EventEmitter<string>();
    @Output() saveUpdate = new EventEmitter<string>();

    showEmojiPicker = false;
    hasUnsavedChanges = false;
    private originalText = '';
    private isInitialized = false;
    private procedureId: string = '';

    constructor(
        private route: ActivatedRoute,
        private procedureService: ProcedureService
    ) {}

    ngOnInit() {
        this.originalText = this.updateText;
        this.isInitialized = true;

        // Get procedure ID from route params
        this.route.params.subscribe(params => {
            this.procedureId = params['id'];
        });
    }

    ngOnChanges(changes: SimpleChanges) {
        // Only reset original text and hasUnsavedChanges on first load or when updateText is first set
        if (changes['updateText'] && !this.isInitialized) {
            this.originalText = this.updateText;
            this.hasUnsavedChanges = false;
            this.isInitialized = true;
        } else if (changes['updateText'] && this.isInitialized) {
            // Don't reset originalText or hasUnsavedChanges here
        }
    }

    // Method to manually set the original text (called by parent when procedure is loaded)
    setOriginalText(text: string) {
        this.originalText = text;
        this.hasUnsavedChanges = false;
    }

    toggleEmojiPicker() {
        this.showEmojiPicker = !this.showEmojiPicker;
    }

    addEmoji(event: any) {
        this.updateText += event.emoji.native;
        this.updateTextChange.emit(this.updateText);
        this.hasUnsavedChanges = this.updateText !== this.originalText;
    }

    onUpdateTextChange(value: string) {
        // Only update if the value actually changed to prevent circular updates
        if (this.updateText !== value) {
            this.updateText = value;
            this.updateTextChange.emit(value);
            this.hasUnsavedChanges = this.updateText !== this.originalText;
        }
    }

    saveChanges() {


        // Check if we have a procedure ID
        if (!this.procedureId || this.procedureId === 'create') {
            this.procedureService.updateProcedure(this.procedureId, {
                updateText: this.updateText
            })
            // Emit the save event to parent component which will handle the error
            this.saveUpdate.emit(this.updateText);
            return;
        }

        // Emit the save event to parent component which will handle the API call
        this.saveUpdate.emit(this.updateText);

        // Reset the unsaved changes state after emitting the save event
        this.resetUnsavedChanges();
    }

    private resetUnsavedChanges() {
        this.originalText = this.updateText;
        this.hasUnsavedChanges = false;
    }
}
