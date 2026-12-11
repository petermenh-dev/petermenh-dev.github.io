import { StyledNumberField } from './NumberField.styles';
import { NumberFieldProps } from './NumberField.types';

export default function NumberField({ rounded = false, min, max, step = 1, inputProps, ...props }: NumberFieldProps) {
  return (
    <StyledNumberField
      type="number"
      rounded={rounded}
      inputProps={{
        min,
        max,
        step,
        inputMode: 'decimal',
        ...inputProps,
      }}
      {...props}
    />
  );
}
