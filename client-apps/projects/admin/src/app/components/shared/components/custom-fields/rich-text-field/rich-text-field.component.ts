import {
    Component,
    Input,
    Output,
    EventEmitter,
    OnInit,
    OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgxEditorModule, Editor, Toolbar } from 'ngx-editor';

import { FormField, RichTextFieldConfig } from '../field.interface';

/**
 * Rich Text Field Component
 *
 * Features:
 * - ngx-editor integration for rich text editing
 * - Active state styling with dark gray background for selected formatting options
 * - Hover effects and smooth transitions
 * - Support for bold, italic, underline, and strike formatting
 * - Automatic content synchronization with form field value
 *
 * Active State Styling:
 * - Bold, italic, underline, and strike buttons show dark gray background when active
 * - Hover effects with subtle animations
 * - Focus states for accessibility
 */
@Component({
    selector: 'app-rich-text-field',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatIconModule,
        MatButtonModule,
        MatTooltipModule,
        NgxEditorModule,
    ],
    templateUrl: './rich-text-field.component.html',
    styleUrl: './rich-text-field.component.css',
})
export class RichTextFieldComponent implements OnInit, OnDestroy {
    @Input() field!: FormField;
    @Input() isEditing: boolean = false;
    @Output() fieldChange = new EventEmitter<FormField>();
    toolbar: Toolbar = [
        // default value
        ['bold', 'italic'],
        ['underline', 'strike'],
        // ["code", "blockquote"],
        // ["ordered_list", "bullet_list"],
        // [{ heading: ["h1", "h2", "h3", "h4", "h5", "h6"] }],
        // ["link", "image"],
        // ["text_color", "background_color"],
        // ["align_left", "align_center", "align_right", "align_justify"],
    ];
    colorPresets = ['red', '#FF0000', 'rgb(255, 0, 0)'];
    editor!: Editor;
    html: string = '';

    isRichTextField(field: FormField): field is RichTextFieldConfig {
        return field.type === 'richtext';
    }

    ngOnInit() {
        this.editor = new Editor({
            content: this.field.value || '',
        });

        // Set initial content
        if (this.isRichTextField(this.field)) {
            this.html = this.field.value || '';
        }
    }

    ngOnDestroy() {
        this.editor.destroy();
    }

    onFieldChange() {
        if (this.isRichTextField(this.field)) {
            this.field.value = this.html;
        }
        this.fieldChange.emit(this.field);
    }

    // Handle content changes from the editor
    onContentChange() {
        // Get HTML content from the editor's view
        const content = this.editor.view.dom.innerHTML;
        this.html = content;
        this.onFieldChange();
    }

    // Handle editor selection changes to update active states
    onSelectionChange() {
        // Force change detection to update active button states
        // The ngx-editor will automatically add/remove 'is-active' class
        setTimeout(() => {
            // Trigger change detection
            this.onContentChange();
        }, 0);
    }

    // Rich text formatting methods using ngx-editor commands
    formatBold() {
        this.editor.commands.toggleBold();
        this.updateContent();
    }

    formatItalic() {
        this.editor.commands.toggleItalics();
        this.updateContent();
    }

    formatUnderline() {
        this.editor.commands.toggleUnderline();
        this.updateContent();
    }

    formatBulletList() {
        this.editor.commands.toggleBulletList();
        this.updateContent();
    }

    formatNumberedList() {
        this.editor.commands.toggleOrderedList();
        this.updateContent();
    }

    // Update content after formatting
    updateContent() {
        setTimeout(() => {
            this.onContentChange();
        }, 0);
    }

    // Check if current selection has specific formatting
    isFormatActive(command: string): boolean {
        // For now, return false as we'll handle active states via CSS
        // The ngx-editor will automatically add 'is-active' class to active buttons
        return false;
    }

    // Handle placeholder functionality
    onEditorFocus() {
        // Focus is handled by ngx-editor
    }

    onEditorBlur() {
        this.onFieldChange();
    }
}
