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

@Component({
    selector: 'app-scheduling',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './scheduling.component.html',
    styleUrl: './scheduling.component.css',
})
export class SchedulingComponent {
    @Input() schedulingData: any = null;
    @Output() schedulingChange = new EventEmitter<any>();

    constructor(private elementRef: ElementRef) {}

    ngOnInit() {
        // If scheduling data is provided, populate the form
        if (this.schedulingData) {
            this.populateFormWithData(this.schedulingData);
        }
    }

    ngOnChanges(changes: any) {
        // Handle changes to schedulingData input
        if (changes.schedulingData && changes.schedulingData.currentValue) {
            this.populateFormWithData(changes.schedulingData.currentValue);
        }
    }

    // Populate form with existing data
    private populateFormWithData(data: any) {
        console.log('Populating scheduling form with data:', data);

        if (data.startDate) this.startDate = data.startDate;
        if (data.endDate) this.endDate = data.endDate;

        if (data.repeatTask) {
            if (data.repeatTask.times) this.repeatNumber = data.repeatTask.times;
            if (data.repeatTask.type) this.repeatPeriod = data.repeatTask.type;
        }

        if (data.selectedDays && Array.isArray(data.selectedDays)) {
            this.selectedDays = [...data.selectedDays];
        }

        if (data.taskCompletionPeriod) {
            if (data.taskCompletionPeriod.times) this.completionNumber = data.taskCompletionPeriod.times;
            if (data.taskCompletionPeriod.type) this.completionPeriod = data.taskCompletionPeriod.type;
        }

        if (data.times && Array.isArray(data.times)) {
            this.addedTimes = data.times.map((t: any) => {
                const timeStr = t.time;
                const [time, period] = timeStr.split(' ');
                const [hours, minutes] = time.split(':');
                return {
                    hours: hours,
                    minutes: minutes,
                    ampm: period as 'AM' | 'PM'
                };
            });
        }

        console.log('Scheduling form populated with data');
    }
    // Listen for clicks anywhere on the document
    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event) {
        const target = event.target as HTMLElement;

        // Repeat dropdown
        const repeatDropdown =
            this.elementRef.nativeElement.querySelector('.repeat-dropdown');
        if (
            this.isRepeatDropdownOpen &&
            repeatDropdown &&
            !repeatDropdown.contains(target)
        ) {
            this.isRepeatDropdownOpen = false;
        }

        // Days dropdown
        const daysDropdown =
            this.elementRef.nativeElement.querySelector('.days-dropdown');
        if (
            this.isDaysDropdownOpen &&
            daysDropdown &&
            !daysDropdown.contains(target)
        ) {
            this.isDaysDropdownOpen = false;
        }

        // Task Completion Period dropdown
        const taskCompDropdown = this.elementRef.nativeElement.querySelector(
            '.task-comp-dropdown'
        );
        if (
            this.isTaskCompDropdownOpen &&
            taskCompDropdown &&
            !taskCompDropdown.contains(target)
        ) {
            this.isTaskCompDropdownOpen = false;
        }
    }

    // Date fields
    startDate = '';
    endDate = '';

    // Repeat fields
    repeatNumber = 1;
    repeatPeriod = 'days';
    isRepeatDropdownOpen = false;

    // Completion fields
    completionNumber = 1;
    completionPeriod = 'days';
    isTaskCompDropdownOpen = false;

    // Task once toggle
    doTaskOnce = true;

    // Select Day
    selectedDays: string[] = [];
    isDaysDropdownOpen = false;

    // Time selection
    timeHours: string = '12';
    timeMinutes: string = '00';
    timeAmPm: 'AM' | 'PM' = 'AM';
    addedTimes: { hours: string; minutes: string; ampm: 'AM' | 'PM' }[] = [];

    // Options
    periods = [
        { value: 'days', label: 'Days' },
        { value: 'weeks', label: 'Weeks' },
        { value: 'months', label: 'Months' },
        { value: 'years', label: 'Years' },
    ];

    days = [
        { value: 'monday', label: 'Monday' },
        { value: 'tuesday', label: 'Tuesday' },
        { value: 'wednesday', label: 'Wednesday' },
        { value: 'thursday', label: 'Thursday' },
        { value: 'friday', label: 'Friday' },
        { value: 'saturday', label: 'Saturday' },
        { value: 'sunday', label: 'Sunday' },
    ];

    hours = Array.from({ length: 12 }, (_, i) =>
        String(i + 1).padStart(2, '0')
    );
    minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

    // === Emit Final Object ===
    private emitSchedule(): void {
        this.schedulingChange.emit({
            startDate: this.startDate,
            endDate: this.endDate,
            repeatTask: {
                times: this.repeatNumber,
                type: this.repeatPeriod,
            },
            selectedDays: this.selectedDays,
            taskCompletionPeriod: {
                times: this.completionNumber,
                type: this.completionPeriod,
            },
            times: this.addedTimes.map((t) => ({
                time: `${t.hours}:${t.minutes} ${t.ampm}`,
            })),
        });
    }

    // === Day Dropdown ===
    toggleDaysDropdown(): void {
        this.isDaysDropdownOpen = !this.isDaysDropdownOpen;
    }

    toggleDaySelection(dayValue: string): void {
        const index = this.selectedDays.indexOf(dayValue);
        index > -1
            ? this.selectedDays.splice(index, 1)
            : this.selectedDays.push(dayValue);
        this.emitSchedule();
    }

    isDaySelected(dayValue: string): boolean {
        return this.selectedDays.includes(dayValue);
    }

    removeDayFromSelection(dayValue: string): void {
        this.selectedDays = this.selectedDays.filter((d) => d !== dayValue);
        this.emitSchedule();
    }

    getDayLabel(dayValue: string): string {
        return this.days.find((d) => d.value === dayValue)?.label || dayValue;
    }

    // === Repeat Period ===
    toggleRepeatDropdown(): void {
        this.isRepeatDropdownOpen = !this.isRepeatDropdownOpen;
    }

    selectRepeatPeriod(value: string): void {
        this.repeatPeriod = value;
        this.isRepeatDropdownOpen = false;
        this.emitSchedule();
    }

    getRepeatLabel(): string {
        return (
            this.periods.find((p) => p.value === this.repeatPeriod)?.label || ''
        );
    }

    // === Task Completion Period ===
    toggleTaskCompDropdown(): void {
        this.isTaskCompDropdownOpen = !this.isTaskCompDropdownOpen;
    }

    selectTaskCompPeriod(value: string): void {
        this.completionPeriod = value;
        this.isTaskCompDropdownOpen = false;
        this.emitSchedule();
    }

    getTaskCompLabel(): string {
        return (
            this.periods.find((p) => p.value === this.completionPeriod)
                ?.label || ''
        );
    }

    // === Checkbox ===
    onDoTaskOnceChange(): void {
        this.doTaskOnce = !this.doTaskOnce;
        this.emitSchedule();
    }

    // === Time Add/Remove ===
    addTime(): void {
        if (this.timeHours && this.timeMinutes) {
            this.addedTimes.push({
                hours: this.timeHours.padStart(2, '0'),
                minutes: this.timeMinutes.padStart(2, '0'),
                ampm: this.timeAmPm,
            });

            this.timeHours = '12';
            this.timeMinutes = '00';
            this.timeAmPm = 'AM';

            this.emitSchedule();
        }
    }

    removeTime(index: number): void {
        this.addedTimes.splice(index, 1);
        this.emitSchedule();
    }

    // === Field Handlers (Bind to input change) ===
    onStartDateChange(): void {
        this.emitSchedule();
    }

    onEndDateChange(): void {
        this.emitSchedule();
    }

    onRepeatNumberChange(): void {
        this.emitSchedule();
    }

    onCompletionNumberChange(): void {
        this.emitSchedule();
    }
}
