import { SwitchProps as MuiSwitchProps } from '@mui/material/Switch';

export interface SwitchProps extends MuiSwitchProps {
  label?: React.ReactNode;
  labelPlacement?: 'end' | 'start' | 'top' | 'bottom';
}
