import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GUIDE } from '../../../utils/constants';
import { GuideCardComponent } from './guide-card/guide-card.component';
@Component({
    selector: 'app-guide',
    standalone: true,
    imports: [CommonModule, FormsModule, GuideCardComponent],
    templateUrl: './guide.component.html',
})
export class GuideComponent {
    searchText = '';

    guides = GUIDE;

    filteredGuides() {
        return this.guides.filter((g) =>
            g.title.toLowerCase().includes(this.searchText.toLowerCase())
        );
    }
}
