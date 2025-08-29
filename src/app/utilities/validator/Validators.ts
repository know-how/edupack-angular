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
