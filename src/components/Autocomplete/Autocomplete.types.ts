import { AutocompleteProps as MuiAutocompleteProps } from '@mui/material/Autocomplete';

export interface AutocompleteOption {
  label: string;
  value: string;
}

export interface AutocompleteProps
  extends Omit<MuiAutocompleteProps<AutocompleteOption, boolean, boolean, boolean>, 'renderInput' | 'options'> {
  options: AutocompleteOption[];
  label?: string;
  placeholder?: string;
  helperText?: React.ReactNode;
  rounded?: boolean;
}
