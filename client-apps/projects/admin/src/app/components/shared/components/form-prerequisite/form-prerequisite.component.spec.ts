import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPrerequisiteComponent } from './form-prerequisite.component';

describe('FormPrerequisiteComponent', () => {
    let component: FormPrerequisiteComponent;
    let fixture: ComponentFixture<FormPrerequisiteComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FormPrerequisiteComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(FormPrerequisiteComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
