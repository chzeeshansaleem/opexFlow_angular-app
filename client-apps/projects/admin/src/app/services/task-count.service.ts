import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TaskTemplateService } from './task-template.service';

export interface ProcedureTaskCount {
    procedureId: string;
    count: number;
}

@Injectable({
    providedIn: 'root',
})
export class TaskCountService {
    private taskCountsSubject = new BehaviorSubject<Map<string, number>>(new Map());
    public taskCounts$ = this.taskCountsSubject.asObservable();

    constructor(private taskTemplateService: TaskTemplateService) {}

    // Get task count for a specific procedure
    getTaskCount(procedureId: string): Observable<number> {
        return new Observable(observer => {
            console.log('TaskCountService - Getting count for procedure:', procedureId);

            // First check if we have a cached count
            const cachedCount = this.taskCountsSubject.value.get(procedureId);
            if (cachedCount !== undefined) {
                console.log('TaskCountService - Returning cached count:', cachedCount);
                observer.next(cachedCount);
            }

            // Fetch fresh count from API
            this.taskTemplateService.findByProcedureId(parseInt(procedureId)).subscribe({
                next: (tasks) => {
                    const count = tasks.length;
                    console.log('TaskCountService - API returned count:', count, 'for procedure:', procedureId);
                    this.updateTaskCount(procedureId, count);
                    observer.next(count);
                    observer.complete();
                },
                error: (error) => {
                    console.error('TaskCountService - Error fetching task count for procedure:', procedureId, error);
                    observer.next(0);
                    observer.complete();
                }
            });
        });
    }

    // Update task count for a procedure
    updateTaskCount(procedureId: string, count: number): void {
        console.log('TaskCountService - Updating count for procedure:', procedureId, 'to:', count);
        const currentCounts = this.taskCountsSubject.value;
        currentCounts.set(procedureId, count);
        this.taskCountsSubject.next(new Map(currentCounts));
        console.log('TaskCountService - Count updated, new state:', currentCounts);
    }

    // Increment task count (when task is created)
    incrementTaskCount(procedureId: string): void {
        console.log('TaskCountService - Incrementing count for procedure:', procedureId);
        const currentCounts = this.taskCountsSubject.value;
        const currentCount = currentCounts.get(procedureId) || 0;
        const newCount = currentCount + 1;
        console.log('TaskCountService - Incrementing from', currentCount, 'to', newCount);
        currentCounts.set(procedureId, newCount);
        this.taskCountsSubject.next(new Map(currentCounts));
        console.log('TaskCountService - Count incremented, new state:', currentCounts);
    }

    // Decrement task count (when task is deleted)
    decrementTaskCount(procedureId: string): void {
        console.log('TaskCountService - Decrementing count for procedure:', procedureId);
        const currentCounts = this.taskCountsSubject.value;
        const currentCount = currentCounts.get(procedureId) || 0;
        if (currentCount > 0) {
            const newCount = currentCount - 1;
            console.log('TaskCountService - Decrementing from', currentCount, 'to', newCount);
            currentCounts.set(procedureId, newCount);
            this.taskCountsSubject.next(new Map(currentCounts));
            console.log('TaskCountService - Count decremented, new state:', currentCounts);
        } else {
            console.log('TaskCountService - Count already 0, not decrementing');
        }
    }

    // Refresh task count for a procedure
    refreshTaskCount(procedureId: string): void {
        console.log('TaskCountService - Refreshing count for procedure:', procedureId);
        this.taskTemplateService.findByProcedureId(parseInt(procedureId)).subscribe({
            next: (tasks) => {
                const count = tasks.length;
                console.log('TaskCountService - Refresh returned count:', count, 'for procedure:', procedureId);
                this.updateTaskCount(procedureId, count);
            },
            error: (error) => {
                console.error('TaskCountService - Error refreshing task count for procedure:', procedureId, error);
                this.updateTaskCount(procedureId, 0);
            }
        });
    }

    // Clear all counts
    clearAllCounts(): void {
        this.taskCountsSubject.next(new Map());
    }

    // Get current count for a procedure (synchronous)
    getCurrentCount(procedureId: string): number {
        return this.taskCountsSubject.value.get(procedureId) || 0;
    }
}
