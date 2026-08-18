import MuiSelect from '@mui/material/Select';
import { styled } from '@mui/material/styles';

interface StyledSelectProps {
  rounded?: boolean;
}

export const StyledSelect = styled(MuiSelect, {
  shouldForwardProp: (prop) => prop !== 'rounded',
})<StyledSelectProps>(({ theme, rounded = false }) => ({
  borderRadius: rounded
    ? (theme.customBorderRadius?.rounded ?? theme.shape.borderRadius)
    : theme.shape.borderRadius,

  '& .MuiOutlinedInput-notchedOutline': {
    borderRadius: rounded
      ? (theme.customBorderRadius?.rounded ?? theme.shape.borderRadius)
      : theme.shape.borderRadius,
  },
}));
