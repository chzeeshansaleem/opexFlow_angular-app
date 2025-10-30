import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TagWithProcedureCount } from '../../../../services/tags.service';

@Component({
    selector: 'app-filter-tags',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './filter-tags.component.html',
})
export class FilterTagsComponent {
    @Input() tags: TagWithProcedureCount[] = [];
    @Input() selectedTag: string = '';
    @Output() tagSelect = new EventEmitter<string>();

    searchTerm = '';

    get filteredTags() {
        if (!this.tags) return [];

        return this.tags.filter((tag) =>
            tag.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
    }

    onTagClick(tagName: string) {
        this.tagSelect.emit(tagName);
    }
}
