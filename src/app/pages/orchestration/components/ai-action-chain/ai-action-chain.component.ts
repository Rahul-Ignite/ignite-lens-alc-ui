import { Component } from '@angular/core';

export interface ActionStep {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  status: 'active' | 'locked' | 'completed';
}

@Component({
  selector: 'app-ai-action-chain',
  standalone: true,
  templateUrl: './ai-action-chain.component.html',
})
export class AiActionChainComponent {
  steps: ActionStep[] = [
    {
      id: 1,
      label: 'Step 1 (Active)',
      title: 'DMS: Adjust Vehicle Pricing',
      subtitle: 'Pending Approval',
      status: 'active',
    },
    {
      id: 2,
      label: 'Step 2 (Locked)',
      title: 'CRM: Targeted Outreach',
      subtitle: 'Multi-agent campaign',
      status: 'locked',
    },
    {
      id: 3,
      label: 'Step 3 (Locked)',
      title: 'Comms: Notify Manager',
      subtitle: 'Execution Summary',
      status: 'locked',
    },
  ];
}
