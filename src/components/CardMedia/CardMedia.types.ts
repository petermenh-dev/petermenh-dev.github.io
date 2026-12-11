import { CardMediaProps as MuiCardMediaProps } from '@mui/material/CardMedia';

export interface CardMediaProps extends MuiCardMediaProps {
  children?: React.ReactNode;
}