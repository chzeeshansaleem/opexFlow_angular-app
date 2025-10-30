import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomaticScoreListComponent } from './automatic-score-list.component';

describe('AutomaticScoreListComponent', () => {
    let component: AutomaticScoreListComponent;
    let fixture: ComponentFixture<AutomaticScoreListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AutomaticScoreListComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(AutomaticScoreListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
