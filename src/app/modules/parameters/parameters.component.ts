import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { parametersModuleList } from './parameter-module-list';

@Component({
    selector: 'app-parameters',
    imports: [CommonModule],
    templateUrl: './parameters.component.html',
    styleUrl: './parameters.component.scss'
})
export class ParametersComponent {
    moduleList = parametersModuleList;

    constructor(private router: Router) { }

    navigateTo(route: string | undefined) {
        if (route) {
            this.router.navigate([route]);
        }
    }
}
