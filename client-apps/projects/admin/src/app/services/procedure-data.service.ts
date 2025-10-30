import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Procedure, ProcedureTeam } from './procedure.service';

export interface ProcedureWithTeams extends Procedure {
    teams?: ProcedureTeam[];
}

@Injectable({
    providedIn: 'root',
})
export class ProcedureDataService {
    private currentProcedureSubject = new BehaviorSubject<ProcedureWithTeams | null>(
        null
    );
    public currentProcedure$ = this.currentProcedureSubject.asObservable();

    // Separate teams observable for real-time updates
    private currentTeamsSubject = new BehaviorSubject<ProcedureTeam[]>([]);
    public currentTeams$ = this.currentTeamsSubject.asObservable();

    setCurrentProcedure(procedure: ProcedureWithTeams | null): void {
        this.currentProcedureSubject.next(procedure);
    }

    getCurrentProcedure(): ProcedureWithTeams | null {
        return this.currentProcedureSubject.value;
    }

    clearCurrentProcedure(): void {
        this.currentProcedureSubject.next(null);
        this.currentTeamsSubject.next([]);
    }

    // Teams management methods
    setCurrentTeams(teams: ProcedureTeam[]): void {
        this.currentTeamsSubject.next(teams);

        // Also update the procedure object with teams
        const currentProcedure = this.currentProcedureSubject.value;
        if (currentProcedure) {
            currentProcedure.teams = teams;
            this.currentProcedureSubject.next({ ...currentProcedure });
        }
    }

    getCurrentTeams(): ProcedureTeam[] {
        return this.currentTeamsSubject.value;
    }

    addTeam(team: ProcedureTeam): void {
        const currentTeams = this.currentTeamsSubject.value;
        const updatedTeams = [...currentTeams, team];
        this.setCurrentTeams(updatedTeams);
    }

    removeTeam(teamId: string): void {
        const currentTeams = this.currentTeamsSubject.value;
        const updatedTeams = currentTeams.filter(t => t.id !== teamId);
        this.setCurrentTeams(updatedTeams);
    }

    clearTeams(): void {
        this.currentTeamsSubject.next([]);
    }
}
