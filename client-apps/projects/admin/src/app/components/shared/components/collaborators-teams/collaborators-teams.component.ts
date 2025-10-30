import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SelectableItem {
    id: string;
    name: string;
    type?: string;
    selected?: boolean;
}

@Component({
    selector: 'app-collaborators-teams',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './collaborators-teams.component.html',
    styleUrl: './collaborators-teams.component.css',
})
export class CollaboratorsTeamsComponent implements OnInit {
    @Input() items: SelectableItem[] = [];
    @Input() mode: 'collaborators' | 'groups' = 'collaborators';
    @Input() placeholder: string = 'Search';
    @Output() selectionChange = new EventEmitter<SelectableItem[]>();

    searchTerm: string = '';
    filteredItems: SelectableItem[] = [];

    ngOnInit() {
        this.filteredItems = [...this.items];
    }

    onSearchChange() {
        if (!this.searchTerm.trim()) {
            this.filteredItems = [...this.items];
        } else {
            this.filteredItems = this.items.filter(
                (item) =>
                    item.name
                        .toLowerCase()
                        .includes(this.searchTerm.toLowerCase()) ||
                    (item.type &&
                        item.type
                            .toLowerCase()
                            .includes(this.searchTerm.toLowerCase()))
            );
        }
    }

    toggleSelection(item: SelectableItem) {
        item.selected = !item.selected;
        this.selectionChange.emit(this.selectedItems);
    }

    get selectedItems(): SelectableItem[] {
        return this.items.filter((item) => item.selected);
    }
}
