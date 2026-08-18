import MuiToggleButton from '@mui/material/ToggleButton';
import { styled } from '@mui/material/styles';

interface StyledToggleButtonProps {
  rounded?: boolean;
}

export const StyledToggleButton = styled(MuiToggleButton, {
  shouldForwardProp: (prop) => prop !== 'rounded',
})<StyledToggleButtonProps>(({ theme, rounded = false }) => ({
  borderRadius: rounded
    ? (theme.customBorderRadius?.rounded ?? theme.shape.borderRadius)
    : theme.shape.borderRadius,
}));
