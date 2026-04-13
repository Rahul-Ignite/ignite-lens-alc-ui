import { Component } from '@angular/core';

export interface SystemNode {
  label: string;
  status: 'online' | 'offline' | 'warning';
}

@Component({
  selector: 'app-system-compliance',
  standalone: true,
  templateUrl: './system-compliance.component.html',
})
export class SystemComplianceComponent {
  systemNodes: SystemNode[] = [
    { label: 'Dealer Management (DMS)', status: 'online' },
    { label: 'Customer Relation (CRM)', status: 'online' },
  ];

  getStatusColor(status: SystemNode['status']): string {
    const map: Record<SystemNode['status'], string> = {
      online: '#4edea3',
      warning: '#ffb95f',
      offline: '#ffb4ab',
    };
    return map[status];
  }

  getStatusClass(status: SystemNode['status']): string {
    const map: Record<SystemNode['status'], string> = {
      online: 'bg-primary animate-pulse',
      warning: 'bg-tertiary',
      offline: 'bg-error',
    };
    return map[status];
  }
}
