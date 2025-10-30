import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Tag {
    id: number;
    name: string;
    status: 'active' | 'pending' | 'deleted';
    createdAt: string;
    updatedAt: string;
}

export interface CreateTagDto {
    name: string;
}

export interface UpdateTagDto {
    name?: string;
    status?: 'active' | 'pending' | 'deleted';
}

export interface TagsResponse {
    tags: Tag[];
    total: number;
}

export interface TagStatistics {
    total: number;
    active: number;
    pending: number;
    deleted: number;
}

export interface TagWithProcedureCount {
    id: number;
    name: string;
    status: 'active' | 'pending' | 'deleted';
    userId: number;
    createdAt: string;
    updatedAt: string;
    procedureCount: number;
}

export interface TagsFilters {
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

@Injectable({
    providedIn: 'root',
})
export class TagsService {
    constructor(private apiService: ApiService) {}

    // Create a new tag
    createTag(createDto: CreateTagDto): Observable<Tag> {
        return this.apiService.post('/tags', createDto);
    }

    // Create multiple tags in bulk
    bulkCreateTags(createDtos: CreateTagDto[]): Observable<Tag[]> {
        return this.apiService.post('/tags/bulk', createDtos);
    }

    // Get all tags with optional filters
    getTags(filters?: TagsFilters): Observable<TagsResponse> {
        return this.apiService.get('/tags', filters);
    }

    // Get all active tags
    getActiveTags(): Observable<Tag[]> {
        return this.apiService.get('/tags/active');
    }

    // Get tag statistics
    getTagStatistics(): Observable<TagStatistics> {
        return this.apiService.get('/tags/statistics');
    }

    // Search tags by name pattern
    searchTagsByName(pattern: string): Observable<Tag[]> {
        return this.apiService.get('/tags/search', { pattern });
    }

    // Get tag by ID
    getTagById(id: number): Observable<Tag> {
        return this.apiService.get(`/tags/${id}`);
    }

    // Update a tag
    updateTag(id: number, updateDto: UpdateTagDto): Observable<Tag> {
        return this.apiService.patch(`/tags/${id}`, updateDto);
    }

    // Activate a tag
    activateTag(id: number): Observable<Tag> {
        return this.apiService.patch(`/tags/${id}/activate`, {});
    }

    // Set tag status to pending
    setTagPending(id: number): Observable<Tag> {
        return this.apiService.patch(`/tags/${id}/pending`, {});
    }

    // Soft delete a tag
    deleteTag(id: number): Observable<Tag> {
        return this.apiService.delete(`/tags/${id}`);
    }

    // Hard delete a tag
    hardDeleteTag(id: number): Observable<void> {
        return this.apiService.delete(`/tags/${id}/hard`);
    }

    // Get tags by multiple IDs
    getTagsByIds(ids: number[]): Observable<Tag[]> {
        return this.apiService.post('/tags/bulk-ids', ids);
    }

    // Get all tags with count of attached procedures
    getTagsWithProcedureCount(
        status?: string
    ): Observable<TagWithProcedureCount[]> {
        const params: any = {};
        if (status) {
            params.status = status;
        }
        return this.apiService.get('/tags/with-procedure-count', params);
    }
}
