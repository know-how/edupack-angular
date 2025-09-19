import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validator to check if a control's value is greater than zero.
 * @returns A ValidatorFn
 */
export function greaterThanZeroValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined || value === '') {
      return null; // Don't validate if there's no value; let `required` handle that.
    }
    // Check if the numeric value is greater than 0
    return Number(value) > 0 ? null : { notGreaterThanZero: true };
  };
}

/**
 * Cross-field validator to ensure the 'max' field is greater than the 'min' field.
 * This validator must be applied to the FormGroup, not an individual FormControl.
 * @param minControlName The name of the minimum value form control.
 * @param maxControlName The name of the maximum value form control.
 * @returns A ValidatorFn for the FormGroup.
 */
export function maxGreaterThanMinValidator(minControlName: string, maxControlName: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const minControl = group.get(minControlName);
    const maxControl = group.get(maxControlName);

    // Don't run validation if controls don't exist or have no value yet
    if (!minControl || !maxControl || !minControl.value || !maxControl.value) {
      return null;
    }

    const minValue = Number(minControl.value);
    const maxValue = Number(maxControl.value);

    // If values are not numbers, let other validators handle it
    if (isNaN(minValue) || isNaN(maxValue)) {
      return null;
    }

    // If max is not greater than min, return an error on the group
    if (maxValue <= minValue) {
      // You can optionally set the error on the specific control as well for easier display
      maxControl.setErrors({ maxNotGreaterThanMin: true });
      return { maxNotGreaterThanMin: true };
    } else {
      // If the max control has our specific error, but is now valid, we should remove it.
      if (maxControl.hasError('maxNotGreaterThanMin')) {
        // Important: Create a new errors object without our custom error,
        // so we don't accidentally clear other errors like 'required'.
        const { maxNotGreaterThanMin, ...otherErrors } = maxControl.errors as any;
        maxControl.setErrors(Object.keys(otherErrors).length > 0 ? otherErrors : null);
      }
      return null;
    }
  };
}

/**
 * Validator to ensure a date control's value is not before the current date (today).
 * Assumes control.value is a string in 'YYYY-MM-DD' format or a Date object.
 * @returns A ValidatorFn
 */
export function startDateNotBeforeTodayValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (value === null || value === undefined || value === '') {
      return null; // Don't validate if there's no value; let `required` handle that.
    }

    const startDate = new Date(value);
    // Set hours, minutes, seconds, milliseconds to 0 for accurate date comparison
    startDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return startDate >= today ? null : { startDateBeforeToday: true };
  };
}

/**
 * Cross-field validator to ensure the 'endDate' field is strictly greater than the 'startDate' field.
 * This validator must be applied to the FormGroup.
 * Assumes control values are strings in 'YYYY-MM-DD' format or Date objects.
 * @param startDateControlName The name of the start date form control.
 * @param endDateControlName The name of the end date form control.
 * @returns A ValidatorFn for the FormGroup.
 */
export function endDateGreaterThanStartDateValidator(startDateControlName: string, endDateControlName: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const startDateControl = group.get(startDateControlName);
    const endDateControl = group.get(endDateControlName);

    // Don't run validation if controls don't exist or have no value yet
    if (!startDateControl || !endDateControl || startDateControl.value === null || startDateControl.value === undefined || endDateControl.value === null || endDateControl.value === undefined) {
      // If a value is missing, other validators (like 'required') should handle it.
      // We don't want to block submission if a field is simply empty.
      return null;
    }

    const startDate = new Date(startDateControl.value);
    const endDate = new Date(endDateControl.value);

    // Check for invalid date objects
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      // If dates are invalid, let other validators (e.g., Angular's 'pattern' or custom date format validator) handle it.
      return null;
    }

    // Compare dates. endDate must be strictly greater than startDate.
    if (endDate <= startDate) {
      // Set error on the endDate control for better user feedback
      endDateControl.setErrors({ endDateNotGreaterThanStartDate: true, ...endDateControl.errors }); // Merge with existing errors
      return { endDateNotGreaterThanStartDate: true };
    } else {
      // If the endDate control has our specific error, but is now valid, remove it.
      if (endDateControl.hasError('endDateNotGreaterThanStartDate')) {
        const { endDateNotGreaterThanStartDate, ...otherErrors } = endDateControl.errors as any;
        endDateControl.setErrors(Object.keys(otherErrors).length > 0 ? otherErrors : null);
      }
      return null;
    }
  };
}
