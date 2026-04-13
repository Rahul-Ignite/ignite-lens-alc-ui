import { Component } from '@angular/core';
import { AiActionChainComponent } from './components/ai-action-chain/ai-action-chain.component';
import { ApprovalHubComponent } from './components/approval-hub/approval-hub.component';
import { SystemComplianceComponent } from './components/system-compliance/system-compliance.component';

@Component({
  selector: 'app-orchestration',
  standalone: true,
  imports: [AiActionChainComponent, ApprovalHubComponent, SystemComplianceComponent],
  templateUrl: './orchestration.component.html',
})
export class OrchestrationComponent {}
