import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-approval-hub',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './approval-hub.component.html',
})
export class ApprovalHubComponent {
  refId = 'ENGINE-8842';
  executionPrice = '$24,600';
  auditNote =
    'Market adjustment to match local competitors. Aligning with regional velocity targets for Q3.';

  onApprove(): void {
    console.log('Approved:', { price: this.executionPrice, note: this.auditNote });
  }

  onReject(): void {
    console.log('Rejected');
  }
}
