import MuiAutocomplete from '@mui/material/Autocomplete';
import { styled } from '@mui/material/styles';

interface StyledAutocompleteProps {
  rounded?: boolean;
}

export const StyledAutocomplete = styled(MuiAutocomplete, {
  shouldForwardProp: (prop) => prop !== 'rounded',
})<StyledAutocompleteProps>(({ theme, rounded = false }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: rounded
      ? (theme.customBorderRadius?.rounded ?? theme.shape.borderRadius)
      : theme.shape.borderRadius,
  },
}));
