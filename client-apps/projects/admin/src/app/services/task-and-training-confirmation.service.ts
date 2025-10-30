import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface CreateTaskAndTrainingConfirmationDto {
    scheduling: any;
    triggers: any;
    trainingRecommendation: string[];
    approvalRequest: string[];
    identityConfirmation?: boolean;
}

export interface UpdateTaskAndTrainingConfirmationDto {
    scheduling?: any;
    triggers?: any;
    trainingRecommendation?: string[];
    approvalRequest?: string[];
    identityConfirmation?: boolean;
}

export interface TaskAndTrainingConfirmationEntity {
    id: number;
    entityTypeId: number;
    entityObjectId: number;
    scheduling: any;
    triggers: any;
    trainingRecommendation: string[];
    approvalRequest: string[];
    identityConfirmation: boolean;
    createdAt: string;
    updatedAt: string;
}

@Injectable({
    providedIn: 'root',
})
export class TaskAndTrainingConfirmationService {
    constructor(private apiService: ApiService) {}

    // Create a new task and training confirmation
    create(
        createDto: CreateTaskAndTrainingConfirmationDto,
        entityTypeId: number,
        entityObjectId: number
    ): Observable<TaskAndTrainingConfirmationEntity> {
        return this.apiService.post(
            `/task-and-training-confirmation/${entityTypeId}/${entityObjectId}`,
            createDto
        );
    }

    // Get all task and training confirmations
    findAll(): Observable<TaskAndTrainingConfirmationEntity[]> {
        return this.apiService.get('/task-and-training-confirmation');
    }

    // Get a specific task and training confirmation by ID
    findOne(id: number): Observable<TaskAndTrainingConfirmationEntity> {
        return this.apiService.get(`/task-and-training-confirmation/${id}`);
    }

    // Get confirmation by entity type and object ID
    findByEntity(
        entityTypeId: number,
        entityObjectId: number
    ): Observable<TaskAndTrainingConfirmationEntity> {
        return this.apiService.get(
            `/task-and-training-confirmation/entity/${entityTypeId}/${entityObjectId}`
        );
    }

    // Update a task and training confirmation
    update(
        id: number,
        updateDto: UpdateTaskAndTrainingConfirmationDto
    ): Observable<TaskAndTrainingConfirmationEntity> {
        return this.apiService.patch(`/task-and-training-confirmation/${id}`, updateDto);
    }

    // Delete a task and training confirmation by ID
    remove(id: number): Observable<void> {
        return this.apiService.delete(`/task-and-training-confirmation/${id}`);
    }

    // Delete confirmation by entity type and object ID
    removeByEntity(entityTypeId: number, entityObjectId: number): Observable<void> {
        return this.apiService.delete(
            `/task-and-training-confirmation/entity/${entityTypeId}/${entityObjectId}`
        );
    }
}
