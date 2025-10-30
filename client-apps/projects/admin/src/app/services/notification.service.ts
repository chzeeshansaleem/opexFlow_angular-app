import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Notification {
    id: string;
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    duration?: number;
}

@Injectable({
    providedIn: 'root',
})
export class NotificationService {
    private notificationsSubject = new BehaviorSubject<Notification[]>([]);
    public notifications$ = this.notificationsSubject.asObservable();

    showSuccess(message: string, duration: number = 3000): void {
        this.showNotification({
            id: this.generateId(),
            type: 'success',
            message,
            duration,
        });
    }

    showError(message: string, duration: number = 5000): void {
        this.showNotification({
            id: this.generateId(),
            type: 'error',
            message,
            duration,
        });
    }

    showInfo(message: string, duration: number = 3000): void {
        this.showNotification({
            id: this.generateId(),
            type: 'info',
            message,
            duration,
        });
    }

    showWarning(message: string, duration: number = 4000): void {
        this.showNotification({
            id: this.generateId(),
            type: 'warning',
            message,
            duration,
        });
    }

    private showNotification(notification: Notification): void {
        const currentNotifications = this.notificationsSubject.value;
        this.notificationsSubject.next([...currentNotifications, notification]);

        // Auto-remove notification after duration
        if (notification.duration) {
            setTimeout(() => {
                this.removeNotification(notification.id);
            }, notification.duration);
        }
    }

    removeNotification(id: string): void {
        const currentNotifications = this.notificationsSubject.value;
        const filteredNotifications = currentNotifications.filter(
            (n) => n.id !== id
        );
        this.notificationsSubject.next(filteredNotifications);
    }

    clearAll(): void {
        this.notificationsSubject.next([]);
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}
