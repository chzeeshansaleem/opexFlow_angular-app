import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ActionFieldValue } from '../components/shared/components/custom-fields/action-field';

export interface ActionTemplate {
    id: string;
    name: string;
    description: string;
    category: 'escalation' | 'notification' | 'reminder' | 'custom';
    actions: ActionFieldValue[];
    variables: string[];
    usageCount: number;
    lastUsed?: Date;
    createdBy: string;
    createdAt: Date;
}

export interface ActionAnalytics {
    actionType: string;
    usageCount: number;
    successRate: number;
    averageResponseTime: number;
    lastUsed: Date;
}

export interface RecipientSource {
    id: string;
    name: string;
    type: 'manual' | 'field' | 'saved' | 'team' | 'group';
    value?: string;
    fieldId?: string;
    teamId?: string;
    groupId?: string;
}

@Injectable({
    providedIn: 'root',
})
export class ActionTemplateService {
    private templatesSubject = new BehaviorSubject<ActionTemplate[]>([]);
    private analyticsSubject = new BehaviorSubject<ActionAnalytics[]>([]);
    private recipientSourcesSubject = new BehaviorSubject<RecipientSource[]>(
        []
    );

    templates$ = this.templatesSubject.asObservable();
    analytics$ = this.analyticsSubject.asObservable();
    recipientSources$ = this.recipientSourcesSubject.asObservable();

    constructor() {
        this.initializeDefaultTemplates();
        this.initializeDefaultRecipientSources();
    }

    // Template Management
    createTemplate(
        template: Omit<ActionTemplate, 'id' | 'usageCount' | 'createdAt'>
    ): ActionTemplate {
        const newTemplate: ActionTemplate = {
            ...template,
            id: this.generateId(),
            usageCount: 0,
            createdAt: new Date(),
        };

        const currentTemplates = this.templatesSubject.value;
        this.templatesSubject.next([...currentTemplates, newTemplate]);

        return newTemplate;
    }

    updateTemplate(id: string, updates: Partial<ActionTemplate>): void {
        const currentTemplates = this.templatesSubject.value;
        const updatedTemplates = currentTemplates.map((template) =>
            template.id === id ? { ...template, ...updates } : template
        );
        this.templatesSubject.next(updatedTemplates);
    }

    deleteTemplate(id: string): void {
        const currentTemplates = this.templatesSubject.value;
        const filteredTemplates = currentTemplates.filter(
            (template) => template.id !== id
        );
        this.templatesSubject.next(filteredTemplates);
    }

    getTemplateById(id: string): ActionTemplate | undefined {
        return this.templatesSubject.value.find(
            (template) => template.id === id
        );
    }

    useTemplate(id: string): void {
        const template = this.getTemplateById(id);
        if (template) {
            template.usageCount++;
            template.lastUsed = new Date();
            this.updateTemplate(id, template);
        }
    }

    // Analytics
    trackActionExecution(
        action: ActionFieldValue,
        success: boolean,
        responseTime?: number
    ): void {
        const currentAnalytics = this.analyticsSubject.value;
        const existingAnalytics = currentAnalytics.find(
            (a) => a.actionType === action.selectedAction
        );

        if (existingAnalytics) {
            existingAnalytics.usageCount++;
            existingAnalytics.successRate = this.calculateSuccessRate(
                existingAnalytics.successRate,
                success
            );
            existingAnalytics.averageResponseTime =
                this.calculateAverageResponseTime(
                    existingAnalytics.averageResponseTime,
                    responseTime || 0
                );
            existingAnalytics.lastUsed = new Date();
        } else {
            const newAnalytics: ActionAnalytics = {
                actionType: action.selectedAction,
                usageCount: 1,
                successRate: success ? 100 : 0,
                averageResponseTime: responseTime || 0,
                lastUsed: new Date(),
            };
            currentAnalytics.push(newAnalytics);
        }

        this.analyticsSubject.next(currentAnalytics);
    }

    // Recipient Sources
    addRecipientSource(source: Omit<RecipientSource, 'id'>): RecipientSource {
        const newSource: RecipientSource = {
            ...source,
            id: this.generateId(),
        };

        const currentSources = this.recipientSourcesSubject.value;
        this.recipientSourcesSubject.next([...currentSources, newSource]);

        return newSource;
    }

    getRecipientSourcesByType(
        type: RecipientSource['type']
    ): RecipientSource[] {
        return this.recipientSourcesSubject.value.filter(
            (source) => source.type === type
        );
    }

    // Advanced Features
    validateNestedConditions(actions: ActionFieldValue[]): {
        isValid: boolean;
        errors: string[];
    } {
        const errors: string[] = [];

        // Check for circular dependencies
        const actionIds = actions.map((a) => a.selectedAction);
        const uniqueIds = new Set(actionIds);

        if (actionIds.length !== uniqueIds.size) {
            errors.push('Duplicate actions detected');
        }

        // Check for required fields
        actions.forEach((action, index) => {
            if (
                action.selectedAction === 'send_email' ||
                action.selectedAction === 'send_text'
            ) {
                if (!action.recipient) {
                    errors.push(`Action ${index + 1}: Recipient is required`);
                }
                if (!action.message) {
                    errors.push(`Action ${index + 1}: Message is required`);
                }
            }
        });

        return {
            isValid: errors.length === 0,
            errors,
        };
    }

    // Variable Processing
    processTemplateVariables(
        message: string,
        context: Record<string, any>
    ): string {
        return message.replace(/\{\{(\w+)\}\}/g, (match, variable) => {
            return context[variable] || match;
        });
    }

    getAvailableVariables(): string[] {
        return [
            'user',
            'timestamp',
            'line_number',
            'shift',
            'location',
            'equipment',
            'priority',
            'status',
        ];
    }

    // Private Methods
    private initializeDefaultTemplates(): void {
        const defaultTemplates: ActionTemplate[] = [
            {
                id: 'escalation_standard',
                name: 'Standard Escalation',
                description:
                    'Escalate issues to management with priority marking',
                category: 'escalation',
                actions: [
                    {
                        selectedAction: 'send_email',
                        recipient: 'management@company.com',
                        message:
                            'Issue requires immediate attention. Priority: {{priority}}. Location: {{location}}. Please review and take action.',
                        priority: 'high',
                        urgent: true,
                    },
                ],
                variables: ['priority', 'location'],
                usageCount: 0,
                createdBy: 'system',
                createdAt: new Date(),
            },
            {
                id: 'notification_general',
                name: 'General Notification',
                description: 'Send a general notification to team members',
                category: 'notification',
                actions: [
                    {
                        selectedAction: 'send_email',
                        recipient: 'team@company.com',
                        message:
                            'General notification: {{message}}. Sent by {{user}} at {{timestamp}}.',
                        priority: 'medium',
                        urgent: false,
                    },
                ],
                variables: ['message', 'user', 'timestamp'],
                usageCount: 0,
                createdBy: 'system',
                createdAt: new Date(),
            },
            {
                id: 'reminder_task',
                name: 'Task Reminder',
                description: 'Send a reminder for pending tasks',
                category: 'reminder',
                actions: [
                    {
                        selectedAction: 'send_text',
                        recipient: '',
                        message:
                            'Reminder: Task {{task_id}} is pending. Please complete as soon as possible.',
                        priority: 'medium',
                        urgent: false,
                    },
                ],
                variables: ['task_id'],
                usageCount: 0,
                createdBy: 'system',
                createdAt: new Date(),
            },
        ];

        this.templatesSubject.next(defaultTemplates);
    }

    private initializeDefaultRecipientSources(): void {
        const defaultSources: RecipientSource[] = [
            {
                id: 'manual_entry',
                name: 'Manual Entry',
                type: 'manual',
            },
            {
                id: 'operator_field',
                name: 'Operator Field',
                type: 'field',
                fieldId: 'operator_email',
            },
            {
                id: 'supervisor_field',
                name: 'Supervisor Field',
                type: 'field',
                fieldId: 'supervisor_email',
            },
            {
                id: 'maintenance_team',
                name: 'Maintenance Team',
                type: 'team',
                teamId: 'maintenance',
            },
            {
                id: 'safety_officers',
                name: 'Safety Officers',
                type: 'group',
                groupId: 'safety',
            },
        ];

        this.recipientSourcesSubject.next(defaultSources);
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }

    private calculateSuccessRate(
        currentRate: number,
        success: boolean
    ): number {
        // Simplified calculation - in real implementation, you'd track total attempts
        return success
            ? Math.min(currentRate + 10, 100)
            : Math.max(currentRate - 10, 0);
    }

    private calculateAverageResponseTime(
        currentAverage: number,
        newTime: number
    ): number {
        // Simplified calculation - in real implementation, you'd track all response times
        return (currentAverage + newTime) / 2;
    }
}
