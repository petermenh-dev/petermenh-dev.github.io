import { TextFieldProps as MuiTextFieldProps } from '@mui/material/TextField';

export interface NumberFieldProps extends Omit<MuiTextFieldProps, 'type'> {
  rounded?: boolean;
  min?: number;
  max?: number;
  step?: number;
}
