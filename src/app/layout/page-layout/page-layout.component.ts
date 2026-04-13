import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopNavBarComponent } from '../top-nav-bar/top-nav-bar.component';
import { SideNavBarComponent } from '../side-nav-bar/side-nav-bar.component';
import { MobileNavComponent } from '../mobile-nav/mobile-nav.component';

@Component({
  selector: 'app-page-layout',
  standalone: true,
  imports: [RouterOutlet, TopNavBarComponent, SideNavBarComponent, MobileNavComponent],
  templateUrl: './page-layout.component.html',
})
export class PageLayoutComponent {}
