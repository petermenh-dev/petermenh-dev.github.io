import { StyledCardContent } from './CardContent.styles';
import { CardContentProps } from './CardContent.types';

export default function CardContent({ children, ...props }: CardContentProps) {
  return <StyledCardContent {...props}>{children}</StyledCardContent>;
}