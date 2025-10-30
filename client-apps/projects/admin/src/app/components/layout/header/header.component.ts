import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import type { Icon } from '@shared/types/icon.type';
import { IconComponent } from '@shared/components/icons/icon.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-header',
    imports: [CommonModule, RouterModule, IconComponent, FormsModule],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css',
})
export class HeaderComponent {
    constructor(private router: Router) {}
    icon: Icon = 'bell';
    isDropdownOpen = false;
    isMobileMenuOpen = false;

    navLinks = [
        { label: 'Design', path: '/design' },
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Profile', path: '/profile' },
        { label: 'Data Management', path: '/data-management' },
        { label: 'Library', path: '/library' },
    ];

    toggleDropdown() {
        this.isDropdownOpen = !this.isDropdownOpen;
    }

    toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    activeTab = 'summary';

    navTabs = [
        { key: 'summary', label: 'Summary' },
        { key: 'tasks', label: 'Tasks' },
        { key: 'training', label: 'Training' },
        { key: 'guides', label: 'Guides' },
    ];

    procedure = {
        title: 'Health & Safety Process',
        description:
            'This procedure details the steps needed to carry out the health and safety process across all of our different plants in Europe, Africa and Asia.',
        tags: ['Maximo', 'Defect Handling', 'Quiz', 'SJ', 'Sandbox'],
        collaborators: [
            { initials: 'AR', email: 'adele@lean6.com' },
            { initials: 'AA', email: 'andreea.anca@lean6.com' },
            { initials: 'TH', email: 'tablet.hovis@lean6.com' },
        ],
        teams: ['Superusers', 'Head of Departments'],
        users: [
            {
                name: 'M',
                avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
            },
            {
                name: 'L',
                avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
            },
            {
                name: 'K',
                avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
            },
        ],
        activities: [
            {
                userInitials: 'TH',
                title: 'Tablet Hovis submitted a report',
                timestamp: 'February 28 2024, 9:50 AM',
                description: 'Very greasy',
            },
            {
                userInitials: 'TH',
                title: 'Tablet Hovis submitted a report',
                timestamp: 'February 28 2024, 9:50 AM',
                description: 'Very greasy',
            },
        ],
    };

    goToNotifications() {
        this.router.navigate(['/notifications']);
    }
}
