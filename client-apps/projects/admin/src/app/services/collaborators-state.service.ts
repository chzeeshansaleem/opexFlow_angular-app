import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Collaborator {
    id: string;
    name: string;
    email: string;
    avatar: string;
    initials: string;
    color: string;
}

@Injectable({
    providedIn: 'root',
})
export class CollaboratorsStateService {
    private collaboratorsSubject = new BehaviorSubject<Collaborator[]>([]);
    public collaborators$ = this.collaboratorsSubject.asObservable();

    updateCollaborators(collaborators: Collaborator[]) {
        this.collaboratorsSubject.next(collaborators);
    }

    getCollaborators(): Collaborator[] {
        return this.collaboratorsSubject.value;
    }
}
