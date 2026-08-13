import { StyledCardActionArea } from './CardActionArea.styles';
import { CardActionAreaProps } from './CardActionArea.types';

export default function CardActionArea({ children, ...props }: CardActionAreaProps) {
  return <StyledCardActionArea {...props}>{children}</StyledCardActionArea>;
}