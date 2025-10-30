import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TaskTemplate } from './task-template.service';

export interface TaskFormData {
    titleText: string;
    descriptionText: string;
}

@Injectable({
    providedIn: 'root',
})
export class TaskCreationService {
    private procedureIdSubject = new BehaviorSubject<string>('');
    public procedureId$ = this.procedureIdSubject.asObservable();

    private createdTaskIdSubject = new BehaviorSubject<number | null>(null);
    public createdTaskId$ = this.createdTaskIdSubject.asObservable();

    private formDataSubject = new BehaviorSubject<TaskFormData | null>(null);
    public formData$ = this.formDataSubject.asObservable();

    private currentTaskSubject = new BehaviorSubject<TaskTemplate | null>(null);
    public currentTask$ = this.currentTaskSubject.asObservable();

    // Auto-saving state
    private isAutoSavingSubject = new BehaviorSubject<boolean>(false);
    public isAutoSaving$ = this.isAutoSavingSubject.asObservable();

    // Confirmation form component reference
    public confirmationFormComponent: any = null;

    setConfirmationFormComponent(component: any): void {
        this.confirmationFormComponent = component;
    }

    setProcedureId(procedureId: string): void {
        this.procedureIdSubject.next(procedureId);
    }

    getProcedureId(): string {
        return this.procedureIdSubject.value;
    }

    clearProcedureId(): void {
        this.procedureIdSubject.next('');
    }

    setCreatedTaskId(taskId: number): void {
        this.createdTaskIdSubject.next(taskId);
    }

    getCreatedTaskId(): number | null {
        return this.createdTaskIdSubject.value;
    }

    clearCreatedTaskId(): void {
        this.createdTaskIdSubject.next(null);
    }

    setFormData(formData: TaskFormData): void {
        this.formDataSubject.next(formData);
    }

    getFormData(): TaskFormData | null {
        return this.formDataSubject.value;
    }

    clearFormData(): void {
        this.formDataSubject.next(null);
    }

    setCurrentTask(task: TaskTemplate): void {
        this.currentTaskSubject.next(task);
    }

    getCurrentTask(): TaskTemplate | null {
        return this.currentTaskSubject.value;
    }

    clearCurrentTask(): void {
        this.currentTaskSubject.next(null);
    }

    setAutoSaving(isAutoSaving: boolean): void {
        this.isAutoSavingSubject.next(isAutoSaving);
    }

    getAutoSaving(): boolean {
        return this.isAutoSavingSubject.value;
    }

    // Clear all data
    clearAll(): void {
        this.procedureIdSubject.next('');
        this.createdTaskIdSubject.next(null);
        this.formDataSubject.next(null);
        this.currentTaskSubject.next(null);
        this.isAutoSavingSubject.next(false);
        this.confirmationFormComponent = null;
    }
}
