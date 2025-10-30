import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { FilterTagsComponent } from '../../shared/components/filter-tags/filter-tags.component';
import { ProcedureCardComponent } from '../../layout/procedure-card/procedure-card.component';
import {
    ProcedureService,
    Procedure,
} from '../../../services/procedure.service';
import {
    TagsService,
    TagWithProcedureCount,
} from '../../../services/tags.service';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        FilterTagsComponent,
        ProcedureCardComponent,
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
    searchTerm = '';
    selectedTag = '';
    tags: TagWithProcedureCount[] = [];
    procedures: Procedure[] = [];
    loading = false;
    tagsLoading = false;

    constructor(
        private procedureService: ProcedureService,
        private tagsService: TagsService,
        private router: Router
    ) {}

    ngOnInit() {
        this.loadProcedures();
        this.loadTags();
    }

    loadProcedures() {
        this.loading = true;

        this.procedureService.getProcedures().subscribe({
            next: (procedures) => {
                this.procedures = procedures || [];
                this.loading = false;
            },
            error: (err) => {
                // Silently handle errors and set empty array
                console.warn(
                    'Could not load procedures, using empty list:',
                    err
                );
                this.procedures = [];
                this.loading = false;
            },
        });
    }

    loadTags() {
        this.tagsLoading = true;

        this.tagsService.getTagsWithProcedureCount().subscribe({
            next: (tags) => {
                this.tags = tags || [];
                this.tagsLoading = false;
            },
            error: (err) => {
                console.warn('Could not load tags, using empty list:', err);
                this.tags = [];
                this.tagsLoading = false;
            },
        });
    }

    filteredTags() {
        if (!this.tags) return [];

        return this.tags.filter((tag) =>
            tag.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
    }

    selectTag(tagName: string) {
        this.selectedTag = this.selectedTag === tagName ? '' : tagName;
    }

    exportData() {
        console.log('Export clicked');
    }

    createNewProcedure() {
        this.router.navigate(['/procedure/create']);
    }

    onProcedureClick(procedure: Procedure) {
        this.router.navigate(['/procedure', procedure.id]);
    }

    get filteredProcedures() {
        let filtered = this.procedures;

        if (this.selectedTag) {
            // Filter procedures by the selected tag
            // Since procedures don't have tags property, we'll filter by label for now
            // In a real implementation, you might want to join procedures with tags in the backend
            filtered = filtered.filter((proc) =>
                proc.label
                    .toLowerCase()
                    .includes(this.selectedTag.toLowerCase())
            );
        }

        if (this.searchTerm.trim()) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter((proc) =>
                proc.label.toLowerCase().includes(term)
            );
        }

        return filtered;
    }
}
