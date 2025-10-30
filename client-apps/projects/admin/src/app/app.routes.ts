// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () =>
            import('./components/routes/main.routes').then(
                (m) => m.MAIN_ROUTES
            ),
    },
    {
        path: 'login',
        loadComponent: () =>
            import('./components/login/login.component').then(
                (m) => m.LoginComponent
            ),
    },
    {
        path: 'forgot-password',
        loadComponent: () =>
            import(
                './components/forgot-password/forgot-password.component'
            ).then((m) => m.ForgotPasswordComponent),
    },
    {
        path: 'sign-up',
        loadComponent: () =>
            import('./components/sign-up/sign-up.component').then(
                (m) => m.SignUpComponent
            ),
    },

    { path: '**', redirectTo: 'orders', pathMatch: 'full' }, // Default
];
