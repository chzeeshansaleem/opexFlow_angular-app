import { ActionFieldValue } from './action-field/action-field.component';

export interface BaseFieldConfig {
    id: string;
    type: string;
    label: string;
    required?: boolean;
    suggestiveText?: string;
    feedbackRequired?: boolean;
    addDescription?: boolean;
    addIfStatement?: boolean;
    value?: any;
    customLabel?: string;
    placeholder?: string;
    options?: string[];
    conditionalFields?: ConditionalField[];
    description?: string;
    min?: number;
    max?: number;
}

export interface ConditionalField {
    id: string;
    parentFieldId: string;
    selectedOption: string;
    fields: FormField[];
}

export interface TextFieldConfig extends BaseFieldConfig {
    type: 'text';
    value?: string;
    customLabel: string;
    placeholder?: string;
}

export interface TextareaFieldConfig extends BaseFieldConfig {
    type: 'textarea';
    customLabel: string;
    placeholder?: string;
}

export interface RichTextFieldConfig extends BaseFieldConfig {
    type: 'richtext';
    customLabel: string;
    placeholder?: string;
    value?: string;
}

export interface NumberFieldConfig extends BaseFieldConfig {
    type: 'number';
    value?: number;
    customLabel: string;
    placeholder?: string;
}

export interface DropdownFieldConfig extends BaseFieldConfig {
    type: 'dropdown';
    value?: string;
    customLabel: string;
    options?: string[];
}

export interface RadioFieldConfig extends BaseFieldConfig {
    type: 'radio';
    value?: string;
    customLabel: string;
    options?: string[];
}

export interface CheckboxFieldConfig extends BaseFieldConfig {
    type: 'checkbox';
    value?: boolean;
    customLabel: string;
    options?: string[];
    selectedOptions?: string[];
}

export interface DateFieldConfig extends BaseFieldConfig {
    type: 'date';
    value?: string;
    customLabel: string;
    showDatePicker?: boolean;
}

export interface TimeFieldConfig extends BaseFieldConfig {
    type: 'time';
    value?: string;
    customLabel: string;
    showTimePicker?: boolean;
}

export interface FileFieldConfig extends BaseFieldConfig {
    type: 'file';
    value?: File[];
    customLabel: string;
}

export interface SectionFieldConfig extends BaseFieldConfig {
    type: 'section';
}

export interface ActionFieldConfig extends BaseFieldConfig {
    type: 'action';
    actions?: ActionFieldValue[];
}

export interface GalleryFieldConfig extends BaseFieldConfig {
    type: 'gallery';
}

export interface GalleryFieldConfig extends BaseFieldConfig {
    type: 'gallery';
    instruction?: string;
    addDescription?: boolean;
    description?: string;
    galleryOptions?: Array<{
        id: string;
        text: string;
        image?: File;
        imageUrl?: string;
        imageTitle?: string;
    }>;
}

export interface AutomaticScoringFieldConfig extends BaseFieldConfig {
    type: 'automatic_scoring';
    scoringItems?: ScoringItem[];
    maxTotal?: number;
    minTotal?: number;
    hygieneScore?: string;
}

export interface ScoringItem {
    id: string;
    criterion: string;
    yesScore: number;
    noScore: number;
    maybeScore?: number;
    yesChecked: boolean;
    noChecked: boolean;
    maybeChecked: boolean;
}

export type FormField =
    | TextFieldConfig
    | TextareaFieldConfig
    | RichTextFieldConfig
    | NumberFieldConfig
    | DropdownFieldConfig
    | RadioFieldConfig
    | CheckboxFieldConfig
    | DateFieldConfig
    | TimeFieldConfig
    | FileFieldConfig
    | SectionFieldConfig
    | ActionFieldConfig
    | GalleryFieldConfig
    | AutomaticScoringFieldConfig;
