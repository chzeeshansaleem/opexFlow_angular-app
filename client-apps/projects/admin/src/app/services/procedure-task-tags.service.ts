import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Tag } from './tags.service';

export interface ProcedureTaskTag {
    id: number;
    entityTypeId: number;
    entityObjectId: number;
    tagId: number;
    tag: Tag;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
}

export interface CreateProcedureTaskTagDto {
    entityTypeId: number;
    entityObjectId: number;
    tagId: number;
}

export interface UpdateProcedureTaskTagDto extends CreateProcedureTaskTagDto {}

@Injectable({
    providedIn: 'root',
})
export class ProcedureTaskTagsService {
    constructor(private apiService: ApiService) {}

    // Helper method to get current user (you may need to implement this based on your auth system)
    private getCurrentUser(): string {
        // This should return the current user's identifier
        // You might get this from a user service, auth service, or local storage
        // For now, using a default value
        return 'admin-user'; // Replace with actual implementation
    }

    // Procedure-specific methods
    getProcedureTags(procedureId: number): Observable<ProcedureTaskTag[]> {
        return this.apiService.get(
            `/procedure-task-tags/procedure/${procedureId}`
        );
    }

    addTagsToProcedure(
        procedureId: number,
        tagIds: number[]
    ): Observable<ProcedureTaskTag[]> {
        const createdBy = this.getCurrentUser();
        return this.apiService.post(
            `/procedure-task-tags/procedure/${procedureId}/tags`,
            { tagIds, createdBy }
        );
    }

    removeTagsFromProcedure(
        procedureId: number,
        tagIds: number[]
    ): Observable<void> {
        // Use the POST alternative endpoint since our API service doesn't support DELETE with body
        return this.apiService.post(
            `/procedure-task-tags/procedure/${procedureId}/tags/remove`,
            { tagIds }
        );
    }

    replaceProcedureTags(
        procedureId: number,
        tagIds: number[]
    ): Observable<ProcedureTaskTag[]> {
        const createdBy = this.getCurrentUser();
        return this.apiService.put(
            `/procedure-task-tags/procedure/${procedureId}/tags`,
            { tagIds, createdBy }
        );
    }

    // Generic entity methods
    getEntityTags(
        entityTypeId: number,
        entityObjectId: number
    ): Observable<ProcedureTaskTag[]> {
        return this.apiService.get(
            `/procedure-task-tags/entity/${entityTypeId}/${entityObjectId}/tags`
        );
    }

    addTagsToEntity(
        entityTypeId: number,
        entityObjectId: number,
        tagIds: number[]
    ): Observable<ProcedureTaskTag[]> {
        const createdBy = this.getCurrentUser();
        return this.apiService.post(
            `/procedure-task-tags/entity/${entityTypeId}/${entityObjectId}/tags`,
            { tagIds, createdBy }
        );
    }

    removeTagsFromEntity(
        entityTypeId: number,
        entityObjectId: number,
        tagIds: number[]
    ): Observable<void> {
        return this.apiService.post(
            `/procedure-task-tags/entity/${entityTypeId}/${entityObjectId}/tags/remove`,
            { tagIds }
        );
    }

    replaceEntityTags(
        entityTypeId: number,
        entityObjectId: number,
        tagIds: number[]
    ): Observable<ProcedureTaskTag[]> {
        const createdBy = this.getCurrentUser();
        return this.apiService.put(
            `/procedure-task-tags/entity/${entityTypeId}/${entityObjectId}/tags`,
            { tagIds, createdBy }
        );
    }

    // Task Template specific methods
    getTaskTemplateTags(taskTemplateId: number): Observable<ProcedureTaskTag[]> {
        return this.apiService.get(
            `/procedure-task-tags/task-template/${taskTemplateId}`
        );
    }

    addTagsToTaskTemplate(
        taskTemplateId: number,
        tagIds: number[]
    ): Observable<ProcedureTaskTag[]> {
        const createdBy = this.getCurrentUser();
        return this.apiService.post(
            `/procedure-task-tags/task-template/${taskTemplateId}/tags`,
            { tagIds, createdBy }
        );
    }

    removeTagsFromTaskTemplate(
        taskTemplateId: number,
        tagIds: number[]
    ): Observable<void> {
        return this.apiService.post(
            `/procedure-task-tags/task-template/${taskTemplateId}/tags/remove`,
            { tagIds }
        );
    }

    replaceTaskTemplateTags(
        taskTemplateId: number,
        tagIds: number[]
    ): Observable<ProcedureTaskTag[]> {
        const createdBy = this.getCurrentUser();
        return this.apiService.put(
            `/procedure-task-tags/task-template/${taskTemplateId}/tags`,
            { tagIds, createdBy }
        );
    }
}
