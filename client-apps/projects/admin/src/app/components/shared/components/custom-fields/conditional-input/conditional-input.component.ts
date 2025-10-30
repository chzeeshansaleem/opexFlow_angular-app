import {
    Component,
    Input,
    Output,
    EventEmitter,
    OnInit,
    OnChanges,
    SimpleChanges,
    ViewChild,
    ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import {
    CdkDragDrop,
    DragDropModule,
    CdkDropList,
} from '@angular/cdk/drag-drop';

import {
    FormField,
    RadioFieldConfig,
    DropdownFieldConfig,
    ConditionalField,
} from '../field.interface';

export interface ConditionalInputConfig {
    id: string;
    parentFieldId: string;
    selectedOption: string;
    conditionalFields: FormField[];
}

// Add interface for field templates
interface FieldTemplate {
    type: string;
    label: string;
    icon: string;
    defaultConfig: Partial<FormField>;
}

@Component({
    selector: 'app-conditional-input',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule, DragDropModule],
    templateUrl: './conditional-input.component.html',
    styleUrl: './conditional-input.component.css',
})
export class ConditionalInputComponent implements OnInit, OnChanges {
    @Input() parentField!: FormField;
    @Input() availableFields: FormField[] = [];
    @Input() fieldTemplates: FieldTemplate[] = []; // Add input for field templates
    @Output() conditionalInputsChange = new EventEmitter<
        ConditionalInputConfig[]
    >();

    conditionalInputs: ConditionalInputConfig[] = [];
    availableOptions: string[] = [];
    usedOptions: Set<string> = new Set();
    private fieldCounter = 0; // Add field counter for unique IDs

    ngOnInit() {
        this.initializeAvailableOptions();
        this.createInitialConditionalInputs();
    }

    ngOnChanges(changes: SimpleChanges) {
        // Re-initialize when parent field changes
        if (changes['parentField']) {
            this.initializeAvailableOptions();
            this.createInitialConditionalInputs();
        }
    }

    private initializeAvailableOptions() {
        if (
            this.isRadioField(this.parentField) ||
            this.isDropdownField(this.parentField)
        ) {
            this.availableOptions = this.parentField.options || [];
            this.usedOptions.clear(); // Reset used options when field changes
        }
    }

    private createInitialConditionalInputs() {
        // Clear existing conditional inputs
        this.conditionalInputs = [];

        // Create conditional inputs for each available option
        if (this.availableOptions.length > 0) {
            // Create first conditional input immediately
            this.addConditionalInput(this.availableOptions[0]);
        }
    }

    isRadioField(field: FormField): field is RadioFieldConfig {
        return field.type === 'radio';
    }

    isDropdownField(field: FormField): field is DropdownFieldConfig {
        return field.type === 'dropdown';
    }

    private isFieldTemplate(item: any): item is FieldTemplate {
        return (
            item &&
            typeof item === 'object' &&
            'defaultConfig' in item &&
            'icon' in item
        );
    }

    addConditionalInput(selectedOption?: string) {
        const option = selectedOption || this.getNextAvailableOption();

        if (option && !this.usedOptions.has(option)) {
            const conditionalInput: ConditionalInputConfig = {
                id: `conditional-${Date.now()}-${Math.random()}`,
                parentFieldId: this.parentField.id,
                selectedOption: option,
                conditionalFields: [],
            };

            this.conditionalInputs.push(conditionalInput);
            this.usedOptions.add(option);
            this.emitChange();
        }
    }

    private getNextAvailableOption(): string | undefined {
        return this.availableOptions.find(
            (option) => !this.usedOptions.has(option)
        );
    }

    removeConditionalInput(index: number) {
        const removedInput = this.conditionalInputs[index];
        this.usedOptions.delete(removedInput.selectedOption);
        this.conditionalInputs.splice(index, 1);
        this.emitChange();
    }

    onDrop(
        event: CdkDragDrop<FormField[]>,
        conditionalInput: ConditionalInputConfig
    ) {
        console.log('Drop event triggered:', event);
        console.log('Previous container:', event.previousContainer);
        console.log('Current container:', event.container);
        console.log('Previous container ID:', event.previousContainer.id);

        if (event.previousContainer === event.container) {
            // Reorder within the same container
            const movedItem = event.container.data[event.previousIndex];
            event.container.data.splice(event.previousIndex, 1);
            event.container.data.splice(event.currentIndex, 0, movedItem);
        } else {
            // Check if the dropped item is from field templates
            if (event.previousContainer.id === 'field-templates') {
                console.log('Dropping from field templates');
                // Handle field template drop
                const droppedItem =
                    event.previousContainer.data[event.previousIndex];
                console.log('Dropped item:', droppedItem);

                if (this.isFieldTemplate(droppedItem)) {
                    const template = droppedItem as FieldTemplate;
                    console.log('Template:', template);
                    const newField: FormField = {
                        ...template.defaultConfig,
                        id: `field_${++this.fieldCounter}`,
                        label: template.defaultConfig.label || template.label,
                        type: template.defaultConfig.type || template.type,
                    } as FormField;
                    console.log('New field created:', newField);
                    conditionalInput.conditionalFields.splice(
                        event.currentIndex,
                        0,
                        newField
                    );
                } else {
                    console.log('Dropped item is not a field template');
                }
            } else {
                console.log('Dropping from other container');
                // Move from available fields to conditional input
                const droppedField =
                    event.previousContainer.data[event.previousIndex];
                const clonedField = this.cloneField(droppedField);
                conditionalInput.conditionalFields.splice(
                    event.currentIndex,
                    0,
                    clonedField
                );
            }
            this.emitChange();
        }
    }

    private cloneField(field: FormField): FormField {
        return {
            ...field,
            id: `${field.id}-${Date.now()}-${Math.random()}`,
        };
    }

    removeFieldFromConditional(
        conditionalInput: ConditionalInputConfig,
        fieldIndex: number
    ) {
        conditionalInput.conditionalFields.splice(fieldIndex, 1);
        this.emitChange();
    }

    canAddMoreConditionalInputs(): boolean {
        return this.usedOptions.size < this.availableOptions.length;
    }

    getRemainingOptions(): string[] {
        return this.availableOptions.filter(
            (option) => !this.usedOptions.has(option)
        );
    }

    addTestField(conditionalInput: ConditionalInputConfig) {
        const testField: FormField = {
            id: `test-field-${++this.fieldCounter}`,
            type: 'text',
            label: 'Test Field',
            customLabel: 'This is a test field',
            placeholder: 'Enter test data',
            required: false,
        } as FormField;

        conditionalInput.conditionalFields.push(testField);
        this.emitChange();
        console.log('Test field added:', testField);
    }

    emitChange() {
        this.conditionalInputsChange.emit(this.conditionalInputs);
    }
}
