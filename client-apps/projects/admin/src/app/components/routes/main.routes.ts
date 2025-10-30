import { Routes } from '@angular/router';

export const MAIN_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('../dashboard-layout/dashboard-layout.component').then(
                (m) => m.DashboardLayoutComponent
            ),
        children: [
            {
                path: '',
                redirectTo: 'home',
                pathMatch: 'full',
            },
            {
                path: 'home',
                title: 'Home',
                loadComponent: () =>
                    import('../pages/home/home.component').then(
                        (m) => m.HomeComponent
                    ),
            },
            {
                path: 'procedure/create',
                title: 'Create New Procedure',
                loadComponent: () =>
                    import(
                        '../pages/procedure-container/procedure-container.component'
                    ).then((m) => m.ProcedureContainerComponent),
                children: [
                    {
                        path: '',
                        redirectTo: 'summary',
                        pathMatch: 'full',
                    },
                    {
                        path: 'summary',
                        title: 'Summary',
                        loadComponent: () =>
                            import(
                                '../pages/procedure-container/summary/summary.component'
                            ).then((m) => m.SummaryComponent),
                    },
                    {
                        path: 'tasks',
                        title: 'Tasks',
                        loadComponent: () =>
                            import('../pages/tasks/tasks.component').then(
                                (m) => m.TasksComponent
                            ),
                    },
                    {
                        path: 'training',
                        title: 'Training',
                        loadComponent: () =>
                            import('../pages/training/training.component').then(
                                (m) => m.TrainingComponent
                            ),
                    },
                    {
                        path: 'guides',
                        title: 'Guides',
                        loadComponent: () =>
                            import('../pages/guide/guide.component').then(
                                (m) => m.GuideComponent
                            ),
                    },
                ],
            },
            {
                path: 'procedure',
                title: 'Procedure',
                loadComponent: () =>
                    import(
                        '../pages/procedure-container/procedure-container.component'
                    ).then((m) => m.ProcedureContainerComponent),
                children: [
                    {
                        path: '',
                        redirectTo: 'summary',
                        pathMatch: 'full',
                    },
                    {
                        path: 'summary',
                        title: 'Summary',
                        loadComponent: () =>
                            import(
                                '../pages/procedure-container/summary/summary.component'
                            ).then((m) => m.SummaryComponent),
                    },
                    {
                        path: 'tasks',
                        title: 'Tasks',
                        loadComponent: () =>
                            import('../pages/tasks/tasks.component').then(
                                (m) => m.TasksComponent
                            ),
                    },
                    {
                        path: 'training',
                        title: 'Training',
                        loadComponent: () =>
                            import('../pages/training/training.component').then(
                                (m) => m.TrainingComponent
                            ),
                    },
                    {
                        path: 'guides',
                        title: 'Guides',
                        loadComponent: () =>
                            import('../pages/guide/guide.component').then(
                                (m) => m.GuideComponent
                            ),
                    },
                ],
            },
            {
                path: 'procedure/:id',
                title: 'Procedure Detail',
                loadComponent: () =>
                    import(
                        '../pages/procedure-container/procedure-container.component'
                    ).then((m) => m.ProcedureContainerComponent),
                children: [
                    {
                        path: '',
                        redirectTo: 'summary',
                        pathMatch: 'full',
                    },
                    {
                        path: 'summary',
                        title: 'Summary',
                        loadComponent: () =>
                            import(
                                '../pages/procedure-container/summary/summary.component'
                            ).then((m) => m.SummaryComponent),
                    },
                    {
                        path: 'tasks',
                        title: 'Tasks',
                        loadComponent: () =>
                            import('../pages/tasks/tasks.component').then(
                                (m) => m.TasksComponent
                            ),
                    },
                    {
                        path: 'training',
                        title: 'Training',
                        loadComponent: () =>
                            import('../pages/training/training.component').then(
                                (m) => m.TrainingComponent
                            ),
                    },
                    {
                        path: 'guides',
                        title: 'Guides',
                        loadComponent: () =>
                            import('../pages/guide/guide.component').then(
                                (m) => m.GuideComponent
                            ),
                    },
                ],
            },
            {
                path: 'task-form',
                title: 'Task Form',
                loadComponent: () =>
                    import('../pages/create-task/create-task.component').then(
                        (m) => m.CreateTaskComponent
                    ),
                children: [
                    {
                        path: '',
                        redirectTo: 'information',
                        pathMatch: 'full',
                    },
                    {
                        path: 'information',
                        title: 'Information',
                        loadComponent: () =>
                            import(
                                '../shared/components/information-form/information-form.component'
                            ).then((m) => m.InformationFormComponent),
                    },
                    {
                        path: 'content',
                        title: 'Content',
                        loadComponent: () =>
                            import(
                                '../shared/components/content-form/content-form.component'
                            ).then((m) => m.ContentFormComponent),
                    },
                    {
                        path: 'prerequisite',
                        title: 'Prerequisite',
                        loadComponent: () =>
                            import(
                                '../shared/components/form-prerequisite/form-prerequisite.component'
                            ).then((m) => m.FormPrerequisiteComponent),
                    },
                    {
                        path: 'confirmation',
                        title: 'Confirmation',
                        loadComponent: () =>
                            import(
                                '../shared/components/confirmation-form/confirmation-form.component'
                            ).then((m) => m.ConfirmationFormComponent),
                    },
                ],
            },
            {
                path: 'training-form',
                title: 'Training Form',
                loadComponent: () =>
                    import(
                        '../pages/create-training/create-training.component'
                    ).then((m) => m.CreateTrainingComponent),
                children: [
                    {
                        path: '',
                        redirectTo: 'information',
                        pathMatch: 'full',
                    },
                    {
                        path: 'information',
                        title: 'Information',
                        loadComponent: () =>
                            import(
                                '../shared/components/information-form/information-form.component'
                            ).then((m) => m.InformationFormComponent),
                    },
                    {
                        path: 'content',
                        title: 'Content',
                        loadComponent: () =>
                            import(
                                '../shared/components/content-form/content-form.component'
                            ).then((m) => m.ContentFormComponent),
                    },
                    {
                        path: 'confirmation',
                        title: 'Confirmation',
                        loadComponent: () =>
                            import(
                                '../shared/components/confirmation-form/confirmation-form.component'
                            ).then((m) => m.ConfirmationFormComponent),
                    },
                ],
            },
            {
                path: 'notifications',
                loadComponent: () =>
                    import(
                        '../pages/notifications/notifications.component'
                    ).then((m) => m.NotificationsComponent),
            },
        ],
    },
];
