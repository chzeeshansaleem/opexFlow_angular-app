import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingReccomendationComponent } from './training-reccomendation.component';

describe('TrainingReccomendationComponent', () => {
    let component: TrainingReccomendationComponent;
    let fixture: ComponentFixture<TrainingReccomendationComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TrainingReccomendationComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(TrainingReccomendationComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
