import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import { useId } from 'react';
import { StyledSelect } from './Select.styles';
import { SelectProps } from './Select.types';

export default function Select({
  label,
  helperText,
  options,
  children,
  rounded = false,
  fullWidth = false,
  ...props
}: SelectProps) {
  const labelId = useId();

  return (
    <FormControl fullWidth={fullWidth}>
      {label && <InputLabel id={labelId}>{label}</InputLabel>}
      <StyledSelect
        labelId={label ? labelId : undefined}
        label={label}
        rounded={rounded}
        {...props}
      >
        {options
          ? options.map((option) => (
              <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </MenuItem>
            ))
          : children}
      </StyledSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
