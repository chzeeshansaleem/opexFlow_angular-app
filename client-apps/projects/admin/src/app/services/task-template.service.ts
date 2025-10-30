import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface TaskTemplate {
    id: number;
    label?: string;
    titleText?: string;
    descriptionText?: string;
    procedureId?: number;
    status: 'templateEditInProgress' | 'active' | 'archived' | 'draft' | 'published';
    approvalMethod?: string;
    flow?: Record<string, any>;
    version?: number;
    trainingRecommendationText?: string;
    identifyConfirmationBool?: boolean;
    createdAt: string;
    updatedAt: string;
    // Additional fields that might be included with relations
    approvals?: any[];
    reports?: any[];
    assignments?: any[];
    procedure?: any;
}

export interface CreateTaskTemplateDto {
    label?: string;
    titleText?: string;
    descriptionText?: string;
    procedureId?: number;
    status?: 'templateEditInProgress' | 'active' | 'archived' | 'draft' | 'published';
    approvalMethod?: string;
    flow?: Record<string, any>;
    version?: number;
    trainingRecommendationText?: string;
    identifyConfirmationBool?: boolean;
}

export interface UpdateTaskTemplateDto {
    label?: string;
    titleText?: string;
    descriptionText?: string;
    procedureId?: number;
    approvalMethod?: string;
    flow?: Record<string, any>;
    version?: number;
    trainingRecommendationText?: string;
    identifyConfirmationBool?: boolean;
}

export interface TaskTemplateResponse {
    taskTemplates: TaskTemplate[];
    total: number;
}

export interface TaskTemplateFilters {
    procedureId?: number;
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

export interface TaskTemplateStatistics {
    total: number;
    templateEditInProgress: number;
    active: number;
    archived: number;
    draft: number;
    published: number;
}

@Injectable({
    providedIn: 'root',
})
export class TaskTemplateService {
    constructor(private apiService: ApiService) {}

    // Create a new task template
    create(createDto: CreateTaskTemplateDto): Observable<TaskTemplate> {
        return this.apiService.post('/task-templates', createDto);
    }

    // Get all task templates with optional relations
    findAll(includeRelations: boolean = false): Observable<TaskTemplate[]> {
        const params: any = {};
        if (includeRelations) {
            params.includeRelations = includeRelations;
        }
        return this.apiService.get('/task-templates', params);
    }

    // Get task template by ID with optional relations
    findOne(id: number, includeRelations: boolean = false): Observable<TaskTemplate> {
        const params: any = {};
        if (includeRelations) {
            params.includeRelations = includeRelations;
        }
        return this.apiService.get(`/task-templates/${id}`, params);
    }

    // Update a task template
    update(id: number, updateDto: UpdateTaskTemplateDto): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}`, updateDto);
    }

    // Delete a task template
    remove(id: number): Observable<void> {
        return this.apiService.delete(`/task-templates/${id}`);
    }

    // Get task templates by procedure ID
    findByProcedureId(procedureId: number): Observable<TaskTemplate[]> {
        return this.apiService.get(`/task-templates/procedure/${procedureId}`);
    }

    // Additional utility methods for enhanced functionality

    // Get task templates with filters and pagination
    getTaskTemplates(filters?: TaskTemplateFilters): Observable<TaskTemplateResponse> {
        return this.apiService.get('/task-templates', filters);
    }

    // Search task templates by title or description
    searchTaskTemplates(query: string): Observable<TaskTemplate[]> {
        return this.apiService.get('/task-templates/search', { q: query });
    }

    // Get task templates by status
    getTaskTemplatesByStatus(status: string): Observable<TaskTemplate[]> {
        return this.apiService.get('/task-templates', { status });
    }

    // Get task template statistics
    getTaskTemplateStatistics(): Observable<TaskTemplateStatistics> {
        return this.apiService.get('/task-templates/statistics');
    }

    // Bulk create task templates
    bulkCreate(createDtos: CreateTaskTemplateDto[]): Observable<TaskTemplate[]> {
        return this.apiService.post('/task-templates/bulk', createDtos);
    }

    // Bulk update task templates
    bulkUpdate(updates: { id: number; data: UpdateTaskTemplateDto }[]): Observable<TaskTemplate[]> {
        return this.apiService.patch('/task-templates/bulk', updates);
    }

    // Bulk delete task templates
    bulkDelete(ids: number[]): Observable<void> {
        return this.apiService.post('/task-templates/bulk-delete', { ids });
    }

    // Activate a task template
    activate(id: number): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}/activate`, {});
    }

    // Deactivate a task template
    deactivate(id: number): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}/deactivate`, {});
    }

    // Set task template to draft
    setDraft(id: number): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}/draft`, {});
    }

    // Set task template to template edit in progress
    setTemplateEditInProgress(id: number): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}/template-edit-in-progress`, {});
    }

    // Set task template to published
    setPublished(id: number): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}/published`, {});
    }

    // Archive a task template
    archive(id: number): Observable<TaskTemplate> {
        return this.apiService.patch(`/task-templates/${id}/archive`, {});
    }

    // Get task templates by multiple IDs
    getTaskTemplatesByIds(ids: number[]): Observable<TaskTemplate[]> {
        return this.apiService.post('/task-templates/bulk-ids', ids);
    }

    // Clone a task template
    clone(id: number, newProcedureId?: number): Observable<TaskTemplate> {
        const payload: any = {};
        if (newProcedureId) {
            payload.procedureId = newProcedureId;
        }
        return this.apiService.post(`/task-templates/${id}/clone`, payload);
    }

    // Get task templates with procedure information
    getTaskTemplatesWithProcedure(procedureId?: number): Observable<TaskTemplate[]> {
        const params: any = { includeRelations: true };
        if (procedureId) {
            params.procedureId = procedureId;
        }
        return this.apiService.get('/task-templates', params);
    }

    // Export task templates
    exportTaskTemplates(filters?: TaskTemplateFilters, format: 'csv' | 'json' = 'json'): Observable<any> {
        const params: any = { ...filters };
        if (format) {
            params.format = format;
        }
        return this.apiService.get('/task-templates/export', params);
    }

    // Import task templates
    importTaskTemplates(file: File): Observable<TaskTemplate[]> {
        const formData = new FormData();
        formData.append('file', file);
        return this.apiService.post('/task-templates/import', formData);
    }
}
