import { SelectProps as MuiSelectProps } from '@mui/material/Select';

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface SelectProps extends Omit<MuiSelectProps<string | number>, 'children'> {
  label?: string;
  helperText?: React.ReactNode;
  options?: SelectOption[];
  children?: React.ReactNode;
  rounded?: boolean;
  fullWidth?: boolean;
}
