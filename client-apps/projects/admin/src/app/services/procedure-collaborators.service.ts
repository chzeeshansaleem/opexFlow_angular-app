import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { CollaboratorsTypeEnum } from '../core/enum/collaborators-type.enum';

export interface CreateProcedureCollaboratorDto {
    procedureId: number;
    collaboratorId: number;
    type: CollaboratorsTypeEnum;
}

export interface UpdateProcedureCollaboratorDto {
    procedureId?: number;
    collaboratorId?: number;
    type?: CollaboratorsTypeEnum;
}

export interface ProcedureCollaborator {
    id: number;
    procedureId: number;
    collaboratorId: number;
    type: CollaboratorsTypeEnum;
    createdAt: string;
    updatedAt: string;
}

@Injectable({
    providedIn: 'root',
})
export class ProcedureCollaboratorsService {
    constructor(private apiService: ApiService) {}

    // Create new procedure collaborator
    createCollaborator(
        dto: CreateProcedureCollaboratorDto
    ): Observable<ProcedureCollaborator> {
        return this.apiService.post('/procedure-collaborators', dto);
    }

    // Get all procedure collaborators
    getAllCollaborators(): Observable<ProcedureCollaborator[]> {
        return this.apiService.get('/procedure-collaborators');
    }

    // Get procedure collaborator by ID
    getCollaborator(id: number): Observable<ProcedureCollaborator> {
        return this.apiService.get(`/procedure-collaborators/${id}`);
    }

    // Update procedure collaborator
    updateCollaborator(
        id: number,
        dto: UpdateProcedureCollaboratorDto
    ): Observable<ProcedureCollaborator> {
        return this.apiService.patch(`/procedure-collaborators/${id}`, dto);
    }

    // Delete procedure collaborator
    deleteCollaborator(id: number): Observable<void> {
        return this.apiService.delete(`/procedure-collaborators/${id}`);
    }

    // Get collaborators by procedure ID
    getCollaboratorsByProcedure(
        procedureId: number
    ): Observable<ProcedureCollaborator[]> {
        return this.apiService.get(
            `/procedure-collaborators/procedure/${procedureId}`
        );
    }

    // Get procedures by collaborator ID and type
    getProceduresByCollaborator(
        collaboratorId: number,
        type: CollaboratorsTypeEnum
    ): Observable<ProcedureCollaborator[]> {
        return this.apiService.get(
            `/procedure-collaborators/collaborator/${collaboratorId}/${type}`
        );
    }
}
