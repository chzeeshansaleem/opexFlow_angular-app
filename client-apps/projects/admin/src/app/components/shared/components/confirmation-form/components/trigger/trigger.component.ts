import {
    Component,
    ElementRef,
    EventEmitter,
    HostListener,
    Output,
    Input,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CollaboratorsComponent } from '../../../collaborators/collaborators.component';
import { TeamsComponent } from '../../../teams/teams.component';

interface Option {
    value: string;
    label: string;
}

@Component({
    selector: 'app-trigger',
    templateUrl: './trigger.component.html',
    styleUrls: ['./trigger.component.css'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CollaboratorsComponent,
        TeamsComponent,
    ],
})
export class TriggerComponent {
    @Input() triggerData: any = null;
    @Output() triggerChanged = new EventEmitter<any>();

    constructor(private elementRef: ElementRef) {}

    ngOnInit() {
        // If trigger data is provided, populate the form
        if (this.triggerData) {
            this.populateFormWithData(this.triggerData);
        }
    }

    ngOnChanges(changes: any) {
        // Handle changes to triggerData input
        if (changes.triggerData && changes.triggerData.currentValue) {
            this.populateFormWithData(changes.triggerData.currentValue);
        }
    }

    // Populate form with existing data
    private populateFormWithData(data: any) {
        console.log('Populating trigger form with data:', data);

        if (data.triggerCondition) this.selectedTriggerCondition = data.triggerCondition;
        if (data.alertOptions && Array.isArray(data.alertOptions)) {
            this.selectedAlertOptions = [...data.alertOptions];
        }
        if (data.teamCompletionOption) this.selectedTeamCompletionOption = data.teamCompletionOption;
        if (typeof data.allowCompletionAfterDueDate === 'boolean') {
            this.allowCompletionAfterDueDate = data.allowCompletionAfterDueDate;
        }
        if (typeof data.markTaskAsDoneAfterDueDate === 'boolean') {
            this.markTaskAsDoneAfterDueDate = data.markTaskAsDoneAfterDueDate;
        }
        if (data.selectedTeamIds && Array.isArray(data.selectedTeamIds)) {
            this.selectedTeamIds = [...data.selectedTeamIds];
        }
        if (data.selectedCollaboratorIds && Array.isArray(data.selectedCollaboratorIds)) {
            this.selectedCollaboratorIds = [...data.selectedCollaboratorIds];
        }

        console.log('Trigger form populated with data');
    }

    // Dropdown flags
    isTriggerConditionsDropdownOpen = false;
    isAlertOptionsDropdownOpen = false;
    isTeamCompletionDropdownOpen = false;

    // Options
    triggerConditions: Option[] = [
        { value: 'condition1', label: 'When a report is submitted' },
        {
            value: 'condition2',
            label: 'When a complimentary action is assigned',
        },
        { value: 'condition3', label: 'When status is changed' },
        { value: 'condition4', label: 'When a comment is made' },
        { value: 'condition5', label: 'When timeline is updated' },
    ];

    alertOptions: Option[] = [
        { value: 'app_notification', label: 'App Notification' },
        { value: 'sms', label: 'SMS' },
        { value: 'email', label: 'Email' },
        { value: 'whatsapp', label: 'Whatsapp' },
    ];

    teamCompletionOptions: string[] = [
        'One assignee can complete task',
        'One assignee From each team must complete task',
        'All assignee must complete task',
    ];

    // Selected
    selectedTriggerCondition: string | null = null;
    selectedAlertOptions: string[] = [];
    selectedTeamCompletionOption: string | null = null;

    allowCompletionAfterDueDate = false;
    markTaskAsDoneAfterDueDate = false;

    // Store selected team and collaborator IDs
    selectedTeamIds: string[] = [];
    selectedCollaboratorIds: string[] = [];

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event) {
        const target = event.target as HTMLElement;

        // Close Trigger Conditions Dropdown
        const triggerDropdown = this.elementRef.nativeElement.querySelector(
            '.trigger-conditions-dropdown'
        );
        if (
            this.isTriggerConditionsDropdownOpen &&
            triggerDropdown &&
            !triggerDropdown.contains(target)
        ) {
            this.isTriggerConditionsDropdownOpen = false;
        }

        // Close Alert Options Dropdown
        const alertDropdown = this.elementRef.nativeElement.querySelector(
            '.alert-options-dropdown'
        );
        if (
            this.isAlertOptionsDropdownOpen &&
            alertDropdown &&
            !alertDropdown.contains(target)
        ) {
            this.isAlertOptionsDropdownOpen = false;
        }

        // Close Team Completion Dropdown
        const teamCompletionDropdown =
            this.elementRef.nativeElement.querySelector(
                '.team-completion-dropdown'
            );
        if (
            this.isTeamCompletionDropdownOpen &&
            teamCompletionDropdown &&
            !teamCompletionDropdown.contains(target)
        ) {
            this.isTeamCompletionDropdownOpen = false;
        }
    }

    // Toggle dropdowns
    toggleTriggerConditionsDropdown() {
        this.isTriggerConditionsDropdownOpen =
            !this.isTriggerConditionsDropdownOpen;
    }

    toggleAlertOptionsDropdown() {
        this.isAlertOptionsDropdownOpen = !this.isAlertOptionsDropdownOpen;
    }

    toggleTeamCompletionDropdown() {
        this.isTeamCompletionDropdownOpen = !this.isTeamCompletionDropdownOpen;
    }

    // Trigger Condition (Single Select)
    selectTriggerCondition(value: string) {
        this.selectedTriggerCondition = value;
        this.isTriggerConditionsDropdownOpen = false;
        this.emitTriggerData();
    }

    getTriggerConditionsLabel(): string {
        if (!this.selectedTriggerCondition) return 'Select condition';
        const found = this.triggerConditions.find(
            (c) => c.value === this.selectedTriggerCondition
        );
        return found?.label || this.selectedTriggerCondition;
    }

    // Alert Options (Multi Select)
    toggleAlertOptionSelection(value: string) {
        const index = this.selectedAlertOptions.indexOf(value);
        if (index === -1) {
            this.selectedAlertOptions.push(value);
        } else {
            this.selectedAlertOptions.splice(index, 1);
        }
        this.emitTriggerData();
    }

    isAlertOptionSelected(value: string): boolean {
        return this.selectedAlertOptions.includes(value);
    }

    removeAlertOptionFromSelection(value: string) {
        this.selectedAlertOptions = this.selectedAlertOptions.filter(
            (v) => v !== value
        );
        this.emitTriggerData();
    }

    getAlertOptionsLabel(): string {
        if (this.selectedAlertOptions.length === 0) return 'Select options';
        return this.selectedAlertOptions
            .map(
                (val) =>
                    this.alertOptions.find((opt) => opt.value === val)?.label ||
                    val
            )
            .join(', ');
    }

    // Team Completion (Single Select)
    selectTeamCompletionOption(option: string) {
        this.selectedTeamCompletionOption = option;
        this.isTeamCompletionDropdownOpen = false;
        this.emitTriggerData();
    }

    getTeamCompletionLabel(): string {
        return this.selectedTeamCompletionOption || 'Select option';
    }

    // Close dropdowns on outside click@HostListener('document:click', ['$event'])@HostListener('document:click', ['$event'])
    clickOutside(event: MouseEvent) {
        // const target = event.target as HTMLElement;
        // if (!this.eRef.nativeElement.contains(target)) {
        //     this.isTriggerConditionsDropdownOpen = false;
        //     this.isAlertOptionsDropdownOpen = false;
        //     this.isTeamCompletionDropdownOpen = false;
        // }
    }

    emitTriggerData() {
        const data = {
            triggerCondition: this.selectedTriggerCondition,
            alertOptions: this.selectedAlertOptions,
            teamCompletionOption: this.selectedTeamCompletionOption,
            allowCompletionAfterDueDate: this.allowCompletionAfterDueDate,
            markTaskAsDoneAfterDueDate: this.markTaskAsDoneAfterDueDate,
            selectedTeamIds: this.selectedTeamIds,
            selectedCollaboratorIds: this.selectedCollaboratorIds,
            // Note: Teams and collaborators will be handled separately by their respective components
            // This component only handles trigger-specific configuration
        };
        this.triggerChanged.emit(data);
    }

    // Handle teams changes
    onTeamsChanged(teamIds: string[]) {
        console.log('Teams changed in trigger component:', teamIds);
        // Store team IDs for later use
        this.selectedTeamIds = teamIds;
        this.emitTriggerData();
    }

    // Handle collaborators changes
    onCollaboratorsChanged(collaborators: any[]) {
        console.log('Collaborators changed in trigger component:', collaborators);
        // Extract user IDs from collaborators
        const userIds = collaborators.map(collab => collab.id);
        this.selectedCollaboratorIds = userIds;
        this.emitTriggerData();
    }
}
