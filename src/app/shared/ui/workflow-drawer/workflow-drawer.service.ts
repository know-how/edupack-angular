import { Injectable, signal } from '@angular/core';

/**
 * Global control for the WorkflowDrawerComponent.
 *
 * Any component can open the drawer for the current module context:
 *
 *   const drawer = inject(WorkflowDrawerService);
 *   drawer.open();
 */
@Injectable({ providedIn: 'root' })
export class WorkflowDrawerService {
    private readonly openSignal = signal(false);
    readonly isOpen = this.openSignal.asReadonly();

    open(): void {
        this.openSignal.set(true);
    }

    close(): void {
        this.openSignal.set(false);
    }

    toggle(): void {
        this.openSignal.update(v => !v);
    }
}
