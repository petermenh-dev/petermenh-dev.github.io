import { StyledSlider } from './Slider.styles';
import { SliderProps } from './Slider.types';

export default function Slider({ showValueLabel = false, ...props }: SliderProps) {
  return <StyledSlider valueLabelDisplay={showValueLabel ? 'auto' : 'off'} {...props} />;
}
