import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    DragDropModule,
    CdkDragDrop,
    moveItemInArray,
    transferArrayItem,
    copyArrayItem,
} from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';

// Import custom field components
import { TextFieldComponent } from '../custom-fields/text-field/text-field.component';
import { TextareaFieldComponent } from '../custom-fields/textarea-field/textarea-field.component';
import { RichTextFieldComponent } from '../custom-fields/rich-text-field/rich-text-field.component';
import { NumberFieldComponent } from '../custom-fields/number-field/number-field.component';
import { DropdownFieldComponent } from '../custom-fields/dropdown-field/dropdown-field.component';
import { RadioFieldComponent } from '../custom-fields/radio-field/radio-field.component';
import { CheckboxFieldComponent } from '../custom-fields/checkbox-field/checkbox-field.component';
import { DateFieldComponent } from '../custom-fields/date-field/date-field.component';
import { TimeFieldComponent } from '../custom-fields/time-field/time-field.component';
import { FileFieldComponent } from '../custom-fields/file-field/file-field.component';
import { AutomaticScoringFieldComponent } from '../custom-fields/automatic-scoring-field/automatic-scoring-field.component';
import { SharedGalleryFieldComponent } from '../custom-fields/shared-gallery-field/shared-gallery-field.component';
import { UploadGuideComponent } from '../upload-guide/upload-guide.component';
import { FilesPreviewComponent } from '../files-preview/files-preview.component';
import { ActionFieldContainerComponent } from '../custom-fields/action-field/action-field-container.component';
import { ActionFieldValue } from '../custom-fields/action-field/action-field.component';

// Import field interfaces
import { FormField } from '../custom-fields/field.interface';

interface FieldTemplate {
    type: string;
    label: string;
    icon: string;
    defaultConfig: Partial<FormField>;
}

interface ProcedureTask {
    id: string;
    label: string;
    icon: string;
    type: string;
}

interface AdditionalFunctionality {
    id: string;
    label: string;
    icon: string;
    type: string;
}

// Enum for section types
enum SectionType {
    INPUT_ELEMENTS = 'input-elements',
    PROCEDURES_TASK = 'procedures-task',
    ADDITIONAL_FUNCTIONALITIES = 'additional-functionalities',
}

@Component({
    selector: 'app-content-form',
    standalone: true,
    imports: [
        CommonModule,
        DragDropModule,
        FormsModule,
        MatIconModule,
        MatButtonModule,
        MatInputModule,
        MatSelectModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatMenuModule,
        // Custom field components
        TextFieldComponent,
        TextareaFieldComponent,
        RichTextFieldComponent,
        NumberFieldComponent,
        DropdownFieldComponent,
        RadioFieldComponent,
        CheckboxFieldComponent,
        DateFieldComponent,
        TimeFieldComponent,
        FileFieldComponent,
        AutomaticScoringFieldComponent,
        SharedGalleryFieldComponent,
        UploadGuideComponent,
        FilesPreviewComponent,
        ActionFieldContainerComponent,
    ],
    templateUrl: './content-form.component.html',
    styleUrl: './content-form.component.css',
})
export class ContentFormComponent {
    ngOnInit() {
        setTimeout(() => {
            this.loading = false;
        }, 1000);
    }

    field = {
        label: 'Sample Label',
        type: 'text',
        feedbackRequired: true,
        addDescription: false,
        addIfStatement: true,
    };

    isDropdownOpen: boolean = false;
    openDropdownIndex: number | null = null;

    // Toggle state for Media/Upload mode - default to Media size (false)
    fieldUploadModes: { [key: number]: boolean } = {};

    // Modal state for guide attachment
    isGuideModalOpen = false;
    currentFieldForGuide: FormField | null = null;
    fieldGuides: { [key: string]: any[] } = {};

    // Accordion behavior - only one section open at a time
    activeSection: SectionType = SectionType.INPUT_ELEMENTS;

    // Search functionality
    searchQuery: string = '';
    filteredProcedureTemplates: ProcedureTask[] = [];

    openDropdown(index: number): void {
        this.openDropdownIndex =
            this.openDropdownIndex === index ? null : index;
    }

    @HostListener('document:click', ['$event.target'])
    onClickOutside(target: HTMLElement) {
        const clickedInside = target.closest('.dropdown-wrapper');
        if (!clickedInside) {
            this.isDropdownOpen = false;
        }
    }

    loading = true;
    fieldTemplates: FieldTemplate[] = [
        {
            type: 'section',
            label: 'New section',
            icon: 'view_module',
            defaultConfig: { label: 'New Section', type: 'section' },
        },
        {
            type: 'text',
            label: 'Single Line Text',
            icon: 'text_fields',
            defaultConfig: {
                label: 'Single Line Text',
                type: 'text',
                required: false,
            },
        },
        {
            type: 'textarea',
            label: 'Multiline Text',
            icon: 'notes',
            defaultConfig: {
                label: 'Multiline Text',
                type: 'textarea',
                required: false,
            },
        },
        {
            type: 'number',
            label: 'Number',
            icon: 'numbers',
            defaultConfig: { label: 'Number', type: 'number', required: false },
        },
        {
            type: 'richtext',
            label: 'Rich Text',
            icon: 'text_format',
            defaultConfig: {
                label: 'Rich Text',
                type: 'richtext',
                required: false,
            },
        },
        {
            type: 'date',
            label: 'Date',
            icon: 'calendar_today',
            defaultConfig: { label: 'Date', type: 'date', required: false },
        },
        {
            type: 'time',
            label: 'Time',
            icon: 'access_time',
            defaultConfig: { label: 'Time', type: 'time', required: false },
        },
        {
            type: 'radio',
            label: 'Multiple Choice',
            icon: 'radio_button_checked',
            defaultConfig: {
                label: 'Multiple Choice',
                type: 'radio',
                required: false,
                options: ['Option 1', 'Option 2', 'Option 3'],
            },
        },
        {
            type: 'checkbox',
            label: 'Checkbox',
            icon: 'check_box_outline',
            defaultConfig: {
                label: 'Checkbox',
                type: 'checkbox',
                required: false,
            },
        },
        {
            type: 'dropdown',
            label: 'Dropdown',
            icon: 'arrow_drop_down',
            defaultConfig: {
                label: 'Dropdown',
                type: 'dropdown',
                required: false,
                options: ['London Plant', 'Newcastle Plant'],
            },
        },
        {
            type: 'file',
            label: 'Media and Upload',
            icon: 'attachment',
            defaultConfig: {
                label: 'Media and Upload',
                type: 'file',
                required: false,
            },
        },
        {
            type: 'action',
            label: 'Action',
            icon: 'offline_bolt',
            defaultConfig: { label: 'Action', type: 'action', required: false },
        },
        {
            type: 'gallery',
            label: 'Image Boolean',
            icon: 'photo_library',
            defaultConfig: {
                label: 'Image Boolean',
                type: 'gallery',
                required: false,
                instruction: '',
                addDescription: false,
                description: '',
                galleryOptions: [],
            },
        },
        {
            type: 'automatic_scoring',
            label: 'Automatic Scoring',
            icon: 'calculate',
            defaultConfig: {
                label: 'Automatic Scoring',
                type: 'automatic_scoring',
                required: false,
            },
        },
    ];

    // Procedures/Task templates based on Figma design
    procedureTemplates: ProcedureTask[] = [
        {
            id: 'raise-issue',
            label: 'Raise an Issue Button',
            icon: 'label',
            type: 'procedure',
        },
        {
            id: 'centreline-check',
            label: 'Centreline Check',
            icon: 'settings',
            type: 'procedure',
        },
        {
            id: 'shift-changeover',
            label: 'Shift Changeover Note',
            icon: 'settings',
            type: 'procedure',
        },
        {
            id: '5s-audit',
            label: '5S Audit',
            icon: 'settings',
            type: 'procedure',
        },
        {
            id: 'other-workflows',
            label: 'Other Workflows',
            icon: 'view_module',
            type: 'procedure',
        },
    ];

    // Additional Functionalities templates
    additionalFunctionalities: AdditionalFunctionality[] = [
        {
            id: 'conditional-logic',
            label: 'Conditional Logic',
            icon: 'code',
            type: 'functionality',
        },
        {
            id: 'validation-rules',
            label: 'Validation Rules',
            icon: 'rule',
            type: 'functionality',
        },
        {
            id: 'auto-save',
            label: 'Auto Save',
            icon: 'save',
            type: 'functionality',
        },
        {
            id: 'progress-tracking',
            label: 'Progress Tracking',
            icon: 'trending_up',
            type: 'functionality',
        },
    ];

    formFields: FormField[] = [];
    editingFieldIndex: number | null = null;
    private fieldCounter = 0;

    constructor() {
        // Initialize filtered procedures with all procedures
        this.filteredProcedureTemplates = [...this.procedureTemplates];
    }

    // Search functionality
    onSearchInput(event: any): void {
        const query = event.target.value.toLowerCase();
        this.searchQuery = query;
        this.filterProcedures(query);
    }

    clearSearch(): void {
        this.searchQuery = '';
        this.filteredProcedureTemplates = [...this.procedureTemplates];
    }

    private filterProcedures(query: string): void {
        if (!query.trim()) {
            this.filteredProcedureTemplates = [...this.procedureTemplates];
        } else {
            this.filteredProcedureTemplates = this.procedureTemplates.filter(
                (procedure) =>
                    procedure.label.toLowerCase().includes(query) ||
                    procedure.type.toLowerCase().includes(query)
            );
        }
    }

    // Accordion section toggle handlers
    onInputElementsToggle(): void {
        this.activeSection = SectionType.INPUT_ELEMENTS;
    }

    onProceduresTaskToggle(): void {
        this.activeSection = SectionType.PROCEDURES_TASK;
    }

    onAdditionalFunctionalitiesToggle(): void {
        this.activeSection = SectionType.ADDITIONAL_FUNCTIONALITIES;
    }

    // Getter methods for section expansion states
    get isInputElementsExpanded(): boolean {
        return this.activeSection === SectionType.INPUT_ELEMENTS;
    }

    get isProceduresTaskExpanded(): boolean {
        return this.activeSection === SectionType.PROCEDURES_TASK;
    }

    get isAdditionalFunctionalitiesExpanded(): boolean {
        return this.activeSection === SectionType.ADDITIONAL_FUNCTIONALITIES;
    }

    onDrop(event: CdkDragDrop<any[]>) {
        if (event.previousContainer === event.container) {
            // Reordering within the form builder
            moveItemInArray(
                this.formFields,
                event.previousIndex,
                event.currentIndex
            );
        } else {
            // Adding new field from template
            const template = event.previousContainer.data[event.previousIndex];
            const newField: FormField = {
                ...template.defaultConfig,
                id: `field_${++this.fieldCounter}`,
                label: template.defaultConfig.label || template.label,
            };

            // Insert at the dropped position
            this.formFields.splice(event.currentIndex, 0, newField);
        }
    }

    attachGuide(field: FormField): void {
        this.currentFieldForGuide = field;
        this.isGuideModalOpen = true;
        this.openDropdownIndex = null;
    }

    openGuideModal(field: FormField): void {
        this.currentFieldForGuide = field;
        this.isGuideModalOpen = true;
        if (
            this.fieldGuides[field.id] &&
            this.fieldGuides[field.id].length > 0
        ) {
            // The modal will auto-open due to hasExistingGuides being true
        }
    }

    closeGuideModal(): void {
        this.isGuideModalOpen = false;
        this.currentFieldForGuide = null;
    }

    onGuideAdded(guideData: any): void {
        if (this.currentFieldForGuide) {
            const fieldId = this.currentFieldForGuide.id;
            if (!this.fieldGuides[fieldId]) {
                this.fieldGuides[fieldId] = [];
            }
            this.fieldGuides[fieldId].push(guideData);
            this.closeGuideModal();
        }
    }

    removeGuide(fieldId: string, guideIndex: number): void {
        if (this.fieldGuides[fieldId]) {
            this.fieldGuides[fieldId].splice(guideIndex, 1);
        }
    }

    removeGuideFile(
        fieldId: string,
        guideIndex: number,
        fileIndex: number
    ): void {
        if (
            this.fieldGuides[fieldId] &&
            this.fieldGuides[fieldId][guideIndex]
        ) {
            const guide = this.fieldGuides[fieldId][guideIndex];
            if (guide.files && guide.files.length > fileIndex) {
                guide.files.splice(fileIndex, 1);
            }
        }
    }

    editField(index: number) {
        this.editingFieldIndex =
            this.editingFieldIndex === index ? null : index;
    }

    saveField() {
        this.editingFieldIndex = null;
    }

    cancelEdit() {
        this.editingFieldIndex = null;
    }

    duplicateField(index: number) {
        const field = this.formFields[index];
        const duplicatedField: FormField = {
            ...field,
            id: `field_${++this.fieldCounter}`,
            label: field.label + ' (Copy)',
        };
        this.formFields.splice(index + 1, 0, duplicatedField);
    }

    removeField(index: number) {
        this.formFields.splice(index, 1);
        if (this.editingFieldIndex === index) {
            this.editingFieldIndex = null;
        }
    }

    updateFieldOptions(field: FormField, event: any) {
        const options = event.target.value
            .split('\n')
            .filter((opt: string) => opt.trim());
        field.options = options;
    }

    onFieldChange(updatedField: FormField, index: number) {
        this.formFields[index] = updatedField;
    }

    onActionFieldChange(actions: ActionFieldValue[], index: number) {
        const field = this.formFields[index];
        if (field.type === 'action') {
            (field as any).actions = actions;
        }
    }

    getFieldActions(field: FormField): ActionFieldValue[] {
        if (field.type === 'action') {
            return (field as any).actions || [];
        }
        return [];
    }

    // Toggle mode between Media and Upload
    selectMode(isUpload: boolean, fieldIndex: number) {
        this.fieldUploadModes[fieldIndex] = isUpload;
    }

    // Get upload mode for a specific field
    getFieldUploadMode(fieldIndex: number): boolean {
        return this.fieldUploadModes[fieldIndex] || false;
    }

    onAddConditionalField(data: any) {
        // Find the parent field
        const parentFieldIndex = this.formFields.findIndex(
            (field) => field.id === data.parentFieldId
        );
        if (parentFieldIndex !== -1) {
            const parentField = this.formFields[parentFieldIndex];

            // Initialize conditionalFields if it doesn't exist
            if (!parentField.conditionalFields) {
                parentField.conditionalFields = [];
            }

            // Create a new conditional field
            const conditionalField = {
                id: `conditional_${Date.now()}`,
                parentFieldId: data.parentFieldId,
                selectedOption: data.selectedOption,
                fields: [],
            };

            parentField.conditionalFields.push(conditionalField);
        }
    }

    getFormJSON(): string {
        const exportFields = this.formFields.map((field) => {
            const exportField: any = {
                type: field.type,
                label: field.label,
            };

            if (field.required) {
                exportField.required = field.required;
            }

            if (field.options && field.options.length > 0) {
                exportField.options = field.options;
            }

            if (field.placeholder) {
                exportField.placeholder = field.placeholder;
            }

            if (field.suggestiveText) {
                exportField.suggestiveText = field.suggestiveText;
            }

            return exportField;
        });

        return JSON.stringify(exportFields, null, 2);
    }

    copyToClipboard() {
        navigator.clipboard.writeText(this.getFormJSON()).then(() => {
            console.log('JSON copied to clipboard');
        });
    }
}
