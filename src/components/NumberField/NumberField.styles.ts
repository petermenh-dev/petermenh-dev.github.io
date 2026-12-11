import MuiTextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

interface StyledNumberFieldProps {
  rounded?: boolean;
}

export const StyledNumberField = styled(MuiTextField, {
  shouldForwardProp: (prop) => prop !== 'rounded',
})<StyledNumberFieldProps>(({ theme, rounded = false }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: rounded
      ? (theme.customBorderRadius?.rounded ?? theme.shape.borderRadius)
      : theme.shape.borderRadius,
  },
}));
