import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon, SweetAlertPosition } from 'sweetalert2';

@Injectable({
    providedIn: 'root'
})
export class NotificationService {

    constructor() { }

    /**
     * Show a toast notification
     * @param title Message to display
     * @param icon Icon type ('success', 'error', 'warning', 'info', 'question')
     * @param timer Duration in ms (default 3000)
     */
    toast(title: string, icon: SweetAlertIcon = 'success', timer: number = 3000) {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: timer,
            timerProgressBar: true,
            didOpen: (toast: any) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        });

        Toast.fire({
            icon: icon,
            title: title
        });
    }

    success(message: string) {
        this.toast(message, 'success');
    }

    error(message: string) {
        this.toast(message, 'error');
    }

    warning(message: string) {
        this.toast(message, 'warning');
    }

    info(message: string) {
        this.toast(message, 'info');
    }

    /**
     * Show a confirmation dialog
     * @param title Title of the dialog
     * @param text Detailed text
     * @param confirmButtonText Text for confirm button
     */
    confirm(title: string, text: string, confirmButtonText: string = 'Yes'): Promise<boolean> {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: confirmButtonText
        }).then((result: any) => {
            return result.isConfirmed;
        });
    }

    /** Maintenance notice shown when a disabled-for-use module is opened. */
    maintenance(moduleName?: string): void {
        Swal.fire({
            icon: 'warning',
            title: 'Module under maintenance',
            text: moduleName
                ? `${moduleName} is currently under scheduled maintenance. Please try again later.`
                : 'This module is currently under scheduled maintenance. Please try again later.',
            confirmButtonText: 'OK',
            confirmButtonColor: '#f59e0b',
            background: '#0d1b30',
            color: '#f8fafc',
            iconColor: '#fbbf24',
            customClass: {
                popup: 'edupack-maintenance-alert',
                title: 'edupack-maintenance-title',
                htmlContainer: 'edupack-maintenance-text',
                confirmButton: 'edupack-maintenance-confirm'
            }
        });
    }

    /**
     * Show an input dialog
     * @param title Title of the dialog
     * @param label Label for input
     * @param value Default value
     * @param placeholder Placeholder text
     */
    prompt(title: string, label: string, value: string = '', placeholder: string = ''): Promise<string | null> {
        return Swal.fire({
            title: title,
            input: 'text',
            inputLabel: label,
            inputValue: value,
            inputPlaceholder: placeholder,
            showCancelButton: true,
            confirmButtonText: 'Save',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#0078d4',
            cancelButtonColor: '#d33'
        }).then((result: any) => {
            if (result.isConfirmed) {
                return result.value;
            }
            return null;
        });
    }

    showSuccess(message: string) {
        this.success(message);
    }

    showError(message: string) {
        this.error(message);
    }

    showInfo(message: string) {
        this.info(message);
    }

    showWarning(message: string) {
        this.warning(message);
    }
}
