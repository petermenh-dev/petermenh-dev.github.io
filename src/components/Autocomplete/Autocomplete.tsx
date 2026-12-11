import TextField from '@mui/material/TextField';
import { StyledAutocomplete } from './Autocomplete.styles';
import { AutocompleteProps } from './Autocomplete.types';

export default function Autocomplete({
  options,
  label,
  placeholder,
  helperText,
  rounded = false,
  ...props
}: AutocompleteProps) {
  return (
    <StyledAutocomplete
      options={options}
      rounded={rounded}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, value) => option.value === value.value}
      renderInput={(params) => (
        <TextField {...params} label={label} placeholder={placeholder} helperText={helperText} />
      )}
      {...props}
    />
  );
}
