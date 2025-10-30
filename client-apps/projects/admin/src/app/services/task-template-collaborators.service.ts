import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { CollaboratorsTypeEnum } from '../core/enum/collaborators-type.enum';

export interface CreateTaskTemplateCollaboratorDto {
    collaboratorId: number;
    type: CollaboratorsTypeEnum;
}

export interface UpdateTaskTemplateCollaboratorDto {
    collaboratorId?: number;
    type?: CollaboratorsTypeEnum;
}

export interface TaskTemplateCollaborator {
    id: number;
    taskTemplateId: number;
    collaboratorId: number;
    type: CollaboratorsTypeEnum;
    createdAt: string;
    updatedAt: string;
}

@Injectable({
    providedIn: 'root',
})
export class TaskTemplateCollaboratorsService {
    constructor(private apiService: ApiService) {}

    // Add collaborator to task template
    addCollaborator(
        taskTemplateId: number,
        dto: CreateTaskTemplateCollaboratorDto
    ): Observable<TaskTemplateCollaborator> {
        return this.apiService.post(`/task-templates/${taskTemplateId}/collaborators`, dto);
    }

    // Get task template collaborators
    getCollaborators(taskTemplateId: number): Observable<TaskTemplateCollaborator[]> {
        return this.apiService.get(`/task-templates/${taskTemplateId}/collaborators`);
    }

    // Remove specific collaborator from task template
    removeCollaborator(
        taskTemplateId: number,
        collaboratorId: number
    ): Observable<void> {
        return this.apiService.delete(`/task-templates/${taskTemplateId}/collaborators/${collaboratorId}`);
    }

    // Remove all collaborators from task template
    removeAllCollaborators(taskTemplateId: number): Observable<void> {
        return this.apiService.delete(`/task-templates/${taskTemplateId}/collaborators`);
    }

    // Update task template collaborator
    updateCollaborator(
        taskTemplateId: number,
        collaboratorId: number,
        dto: UpdateTaskTemplateCollaboratorDto
    ): Observable<TaskTemplateCollaborator> {
        return this.apiService.patch(`/task-templates/${taskTemplateId}/collaborators/${collaboratorId}`, dto);
    }
}
