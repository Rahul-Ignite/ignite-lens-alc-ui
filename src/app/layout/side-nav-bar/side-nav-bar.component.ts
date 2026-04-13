import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-side-nav-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-nav-bar.component.html',
})
export class SideNavBarComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'grid_view', route: '/dashboard' },
    { label: 'Action Chains', icon: 'account_tree', route: '/orchestration' },
    { label: 'Approvals', icon: 'rule', route: '/approvals' },
    { label: 'Observability', icon: 'query_stats', route: '/observability' },
    { label: 'Compliance', icon: 'verified_user', route: '/compliance' },
  ];
}
