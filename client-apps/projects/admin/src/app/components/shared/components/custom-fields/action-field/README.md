# Action Field System

A dynamic action field system that provides dropdown selection with conditional field injection, similar to Zaptic's workflow engine but with enhanced capabilities.

## Features

### 🎯 Core Functionality

- **Dynamic Field Injection**: Fields appear based on selected action type
- **Dropdown Selection**: Choose from predefined action types
- **Conditional Logic**: Different fields for different action types
- **Validation**: Real-time validation with error messages

### 📧 Action Types

- **Send Email**: Requires recipient, message, and optional urgency settings
- **Send Text**: Requires phone number and message
- **Go to next section**: Navigation action, no additional fields
- **Go to end**: End action, no additional fields
- **Custom Action**: Configurable with custom requirements

### 🔧 Advanced Features

#### 1. Smart Recipient Input

- **Manual Entry**: Direct email/phone input
- **Form Field Reference**: Pull from previous form fields
- **Saved Recipients**: Choose from teams, groups, or saved contacts

#### 2. Template Variables

Insert dynamic variables into messages:

- `{{user}}` - Current user
- `{{timestamp}}` - Current timestamp
- `{{line_number}}` - Production line number
- `{{shift}}` - Current shift
- `{{location}}` - Current location
- `{{equipment}}` - Equipment identifier
- `{{priority}}` - Priority level
- `{{status}}` - Current status

#### 3. Priority & Urgency

- **Urgency Toggle**: Mark emails as urgent
- **Priority Levels**: Low, Medium, High
- **Visual Indicators**: Color-coded priority display

#### 4. Action Templates

Pre-configured action sets for common scenarios:

- **Standard Escalation**: Escalate issues to management
- **General Notification**: Send team notifications
- **Task Reminder**: Remind about pending tasks

#### 5. Analytics & Auditability

Track action performance:

- **Usage Count**: How often each action is used
- **Success Rate**: Percentage of successful executions
- **Response Time**: Average time to completion
- **Last Used**: Timestamp of last execution

## Usage

### Basic Implementation

```typescript
import {
    ActionFieldContainerComponent,
    ActionFieldValue,
} from '@shared/components/custom-fields/action-field';

@Component({
    selector: 'app-my-component',
    template: `
        <app-action-field-container
            [actions]="actions"
            (actionsChange)="onActionsChange($event)"
        >
        </app-action-field-container>
    `,
})
export class MyComponent {
    actions: ActionFieldValue[] = [];

    onActionsChange(actions: ActionFieldValue[]) {
        this.actions = actions;
        // Handle action changes
    }
}
```

### Advanced Configuration

```typescript
// Custom action types
const customActions: ActionOption[] = [
    {
        id: 'send_slack',
        label: 'Send Slack Message',
        type: 'custom',
        requiresRecipient: true,
        requiresMessage: true,
    },
    {
        id: 'create_ticket',
        label: 'Create Support Ticket',
        type: 'custom',
        requiresMessage: true,
    },
];

// Custom templates
const customTemplates = [
    {
        id: 'safety_alert',
        name: 'Safety Alert',
        content:
            'SAFETY ALERT: {{message}}. Location: {{location}}. Immediate action required.',
    },
];
```

## Service Integration

### ActionTemplateService

The service provides advanced features:

```typescript
import { ActionTemplateService } from './services/action-template.service';

constructor(private actionTemplateService: ActionTemplateService) {}

// Create custom template
const template = this.actionTemplateService.createTemplate({
    name: 'Custom Escalation',
    description: 'Custom escalation template',
    category: 'escalation',
    actions: [/* action configuration */],
    variables: ['priority', 'location'],
    createdBy: 'current-user'
});

// Track analytics
this.actionTemplateService.trackActionExecution(action, true, 1500);

// Validate nested conditions
const validation = this.actionTemplateService.validateNestedConditions(actions);
if (!validation.isValid) {
    console.log('Validation errors:', validation.errors);
}
```

## Nested Conditional Logic

The system supports complex conditional logic:

```typescript
// Example: Conditional field based on multiple factors
if (action.selectedAction === 'send_email' && action.urgent) {
    // Show priority level field
    showPriorityField = true;
}

if (action.selectedAction === 'send_email' && recipientSource === 'field') {
    // Show field selector
    showFieldSelector = true;
}
```

## Analytics Dashboard

Track action effectiveness:

```typescript
// Subscribe to analytics
this.actionTemplateService.analytics$.subscribe((analytics) => {
    console.log('Action analytics:', analytics);
    // Display in dashboard
});
```

## Comparison with Zaptic

### Similarities

- ✅ No-code task editors
- ✅ Dropdown-triggered follow-up inputs
- ✅ Conditional routing between sections
- ✅ Pre-configured actions with optional inputs

### Enhancements Beyond Zaptic

- 🔥 **Nested Conditional Logic**: Multi-layer condition support
- 🔥 **Dynamic Recipient Inputs**: Multiple recipient source options
- 🔥 **Inline Template Builder**: Rich variable system
- 🔥 **Action Templates**: Reusable action configurations
- 🔥 **Analytics & Auditability**: Performance tracking
- 🔥 **Advanced Validation**: Complex rule validation

## Future Enhancements

### Planned Features

1. **Drag & Drop Reordering**: Visual action reordering
2. **Conditional Branching**: If/else logic in actions
3. **Integration APIs**: Connect to external services
4. **Advanced Templates**: Rich text and markdown support
5. **Real-time Collaboration**: Multi-user editing
6. **Version Control**: Action history and rollback

### Technical Roadmap

- [ ] WebSocket integration for real-time updates
- [ ] GraphQL API for complex queries
- [ ] Microservice architecture for scalability
- [ ] Machine learning for action optimization
- [ ] Mobile SDK for native apps

## Demo

Visit `/action-demo` to see the system in action with live examples and feature demonstrations.

## Contributing

1. Follow the existing code structure
2. Add comprehensive tests
3. Update documentation
4. Ensure accessibility compliance
5. Test with different screen sizes

## License

This component is part of the OpexFlow system and follows the project's licensing terms.
