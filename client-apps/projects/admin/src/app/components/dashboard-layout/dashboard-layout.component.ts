import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../layout/header/header.component';

interface MenuOption {
    icon: string;
    label: string;
    path: string;
}
@Component({
    selector: 'app-dashboard-layout',
    templateUrl: './dashboard-layout.component.html',
    styleUrl: './dashboard-layout.component.css',
    standalone: true,
    imports: [CommonModule, RouterModule, HeaderComponent],
})
export class DashboardLayoutComponent {
    @Input({ required: true }) title!: string;

    isDrawerOpen = false;

    toggleDrawer() {
        this.isDrawerOpen = !this.isDrawerOpen;
    }

    drawerMenuItems: MenuOption[] = [
        {
            icon: 'home',
            label: 'Home',
            path: '/home',
        },
        {
            icon: 'chart-bar',
            label: 'Procedure',
            path: '/procedure',
        },
        {
            icon: 'users',
            label: 'Users',
            path: '/users',
        },
        {
            icon: 'cog',
            label: 'Settings',
            path: '/settings',
        },
    ];
}
