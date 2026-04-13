import { Routes } from '@angular/router';
import { PageLayoutComponent } from './layout/page-layout/page-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: PageLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'orchestration',
        pathMatch: 'full',
      },
      {
        path: 'orchestration',
        loadComponent: () =>
          import('./pages/orchestration/orchestration.component').then(
            (m) => m.OrchestrationComponent
          ),
        title: 'Action Chains — ActionForge',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/coming-soon/coming-soon.component').then(
            (m) => m.ComingSoonComponent
          ),
        data: { title: 'Dashboard' },
        title: 'Dashboard — ActionForge',
      },
      {
        path: 'approvals',
        loadComponent: () =>
          import('./pages/coming-soon/coming-soon.component').then(
            (m) => m.ComingSoonComponent
          ),
        data: { title: 'Approvals' },
        title: 'Approvals — ActionForge',
      },
      {
        path: 'observability',
        loadComponent: () =>
          import('./pages/coming-soon/coming-soon.component').then(
            (m) => m.ComingSoonComponent
          ),
        data: { title: 'Observability' },
        title: 'Observability — ActionForge',
      },
      {
        path: 'compliance',
        loadComponent: () =>
          import('./pages/coming-soon/coming-soon.component').then(
            (m) => m.ComingSoonComponent
          ),
        data: { title: 'Compliance' },
        title: 'Compliance — ActionForge',
      },
      {
        path: 'nodes',
        loadComponent: () =>
          import('./pages/coming-soon/coming-soon.component').then(
            (m) => m.ComingSoonComponent
          ),
        data: { title: 'Nodes' },
        title: 'Nodes — ActionForge',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
