import FormControlLabel from '@mui/material/FormControlLabel';
import { StyledSwitch } from './Switch.styles';
import { SwitchProps } from './Switch.types';

export default function Switch({ label, labelPlacement = 'end', ...props }: SwitchProps) {
  const control = <StyledSwitch {...props} />;

  if (!label) {
    return control;
  }

  return (
    <FormControlLabel
      control={control}
      label={label}
      labelPlacement={labelPlacement}
    />
  );
}
