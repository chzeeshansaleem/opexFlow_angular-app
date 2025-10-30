// notifications.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Notification {
    id: string;
    avatar: string;
    name: string;
    activity: string;
    date: string;
    isMe: boolean;
    taskName?: string;
    linkText?: string;
}

@Component({
    selector: 'app-notifications',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './notifications.component.html',
})
export class NotificationsComponent {
    notifications: Notification[] = [
        {
            id: '1',
            avatar: 'ML',
            name: 'Manu Lakha',
            activity: 'sent a user invite request',
            date: '28 Mar 2024',
            isMe: false,
        },
        {
            id: '2',
            avatar: 'TH',
            name: 'Tablet Hovis',
            activity: 'assigned a new task to you',
            date: '22 Mar 2024',
            isMe: false,
        },
        {
            id: '3',
            avatar: 'ML',
            name: 'Manu Lakha',
            activity: 'has added you as a collaborator on',
            date: '14 Mar 2024',
            isMe: false,
            linkText: 'Health and Safety',
            taskName: 'task',
        },
        {
            id: '4',
            avatar: 'TH',
            name: 'Tablet Hovis',
            activity:
                'has commented on your task approval and requested revision',
            date: '10 Mar 2024',
            isMe: false,
        },
        {
            id: '5',
            avatar: 'AO',
            name: 'Andre Oprea',
            activity: 'mentioned you on',
            date: '20 Feb 2024',
            isMe: false,
            linkText: 'Bottling Quality Check',
        },
        {
            id: '6',
            avatar: 'TH',
            name: 'Tablet Hovis',
            activity: 'has added and made you admin of',
            date: '18 Feb 2024',
            isMe: false,
            linkText: 'Operator Team II',
        },
        {
            id: '7',
            avatar: 'AO',
            name: 'Andre Oprea',
            activity: 'has sent you task',
            date: '18 Feb 2024',
            isMe: false,
            linkText: 'Shift Changeover Note',
            taskName: 'for approval',
        },
        {
            id: '8',
            avatar: 'ML',
            name: 'Tablet Hovis',
            activity:
                'has changed the status of task CIL Palletizer from open to complete',
            date: '6 Feb 2024',
            isMe: false,
        },
    ];

    getAvatarClass(avatar: string): string {
        const colorClasses = {
            ML: 'bg-purple-500',
            TH: 'bg-blue-500',
            AO: 'bg-green-500',
        };
        return (
            colorClasses[avatar as keyof typeof colorClasses] || 'bg-gray-500'
        );
    }

    getActivityText(notification: Notification): string {
        if (notification.isMe) {
            return notification.activity
                .replace(/you/g, 'yourself')
                .replace(/your/g, 'your own');
        }
        return notification.activity;
    }
}
