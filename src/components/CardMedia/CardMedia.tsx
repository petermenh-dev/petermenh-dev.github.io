import { StyledCardMedia } from './CardMedia.styles';
import { CardMediaProps } from './CardMedia.types';

export default function CardMedia({ children, ...props }: CardMediaProps) {
  return <StyledCardMedia {...props}>{children}</StyledCardMedia>;
}