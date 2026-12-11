import { StyledToggleButton } from './ToggleButton.styles';
import { ToggleButtonProps } from './ToggleButton.types';

export default function ToggleButton({ rounded = false, children, ...props }: ToggleButtonProps) {
  return (
    <StyledToggleButton rounded={rounded} {...props}>
      {children}
    </StyledToggleButton>
  );
}
