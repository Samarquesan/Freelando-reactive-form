import { Validators } from '@angular/forms';

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface FormFieldBase {
  label: string;
  formControlName: string;
  type: string;

  required?: boolean;

  placeholder: string;

  errorMessages?: {
    [key: string]: string
  };

  validators?: any[];

  asyncValidators?: any[];

  width?: string;

  options?: FormFieldOption[];
}
