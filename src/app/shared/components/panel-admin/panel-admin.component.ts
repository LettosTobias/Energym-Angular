import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-panel-admin',
  imports: [RouterOutlet, CommonModule, RouterModule],
  templateUrl: './panel-admin.component.html',
})
export class PanelAdminComponent {
    constructor(private router: Router) {}


}
