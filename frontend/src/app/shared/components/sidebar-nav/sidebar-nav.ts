import { Component, input, output } from '@angular/core';
import { NavItem } from '../../../core/access/navigation.config';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar-nav',
  styleUrl: './sidebar-nav.css',
  templateUrl: './sidebar-nav.html',
})
export class SidebarNav {
  items = input.required<NavItem[]>();
  logout = output<void>();
}
