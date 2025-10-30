import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface ProcedureUpdatePayload {
    label: string;
    taskApprovalMethod: string;
    updateText: string;
    infoText: string;
}

export interface Procedure {
    id: string;
    label: string;
    taskApprovalMethod: string;
    updateText: string;
    infoText: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProcedureTeam {
    id: string;
    procedureId: number;
    groupId: number;
    group: {
        id: number;
        name: string;
        createdAt: string;
        updatedAt: string;
        isDeleted: boolean;
        updatedBy: string | null;
        createdBy: string | null;
    };
    createdAt: string;
    updatedAt: string;
    isDeleted: boolean;
    updatedBy: string | null;
    createdBy: string | null;
}

export interface CreateProcedureTeamDto {
    procedureId: number;
    teamId: number;
}

@Injectable({
    providedIn: 'root',
})
export class ProcedureService {
    constructor(private apiService: ApiService) {}

    // Create new procedure
    createProcedure(payload: ProcedureUpdatePayload): Observable<Procedure> {
        return this.apiService.post('/procedures', payload);
    }

    // Update existing procedure
    updateProcedure(
        procedureId: string,
        payload: Partial<ProcedureUpdatePayload>
    ): Observable<Procedure> {
        return this.apiService.patch(`/procedures/${procedureId}`, payload);
    }

    // Get procedure by ID
    getProcedure(procedureId: string): Observable<Procedure> {
        return this.apiService.get(`/procedures/${procedureId}`);
    }

    // Get all procedures
    getProcedures(params?: any): Observable<Procedure[]> {
        return this.apiService.get('/procedures', params);
    }

    // Delete procedure
    deleteProcedure(procedureId: string): Observable<{ success: boolean }> {
        return this.apiService.delete(`/procedures/${procedureId}`);
    }

    // Get procedure count
    getProcedureCount(params?: any): Observable<number> {
        return this.apiService.get('/procedures/count', params);
    }

    // Team management methods
    addTeamToProcedure(procedureId: string, teamId: string): Observable<ProcedureTeam> {
        return this.apiService.post(`/procedures/${procedureId}/groups/${teamId}`, {});
    }

    removeTeamFromProcedure(procedureId: string, teamId: string): Observable<void> {
        return this.apiService.delete(`/procedures/${procedureId}/groups/${teamId}`);
    }

    getProcedureTeams(procedureId: string): Observable<ProcedureTeam[]> {
        return this.apiService.get(`/procedures/${procedureId}/groups`);
    }
}
