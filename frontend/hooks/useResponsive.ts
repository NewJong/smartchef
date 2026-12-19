import { useWindowDimensions } from 'react-native';

const TABLET_WIDTH = 640;
const DESKTOP_WIDTH = 1024;

export interface ResponsiveValue<T> {
  phone: T;
  tablet: T;
  desktop: T;
}

export function useResponsive() {
  const { width } = useWindowDimensions();
  const device =
    width >= DESKTOP_WIDTH
      ? 'desktop'
      : width >= TABLET_WIDTH
        ? 'tablet'
        : 'phone';

  return {
    width,
    isPhone: device === 'phone',
    isDesktop: device === 'desktop',
    gutter: device === 'phone' ? 20 : 32,
    select: <T>(values: ResponsiveValue<T>) => values[device],
  };
}
