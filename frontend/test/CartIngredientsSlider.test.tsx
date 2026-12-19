import React from 'react';
import { useWindowDimensions } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import CartIngredientsSlider from '@/components/CartIngredientsSlider';
import { CartIngredients } from '@/interfaces/CartIngredients';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const items: CartIngredients[] = [
  { ingredient: { id: 1, name: 'A', image: 'imgA' }, quantity: 1 },
  { ingredient: { id: 2, name: 'B', image: 'imgB' }, quantity: 2 },
];

describe.each([
  ['phone', 375],
  ['desktop', 1280],
])('CartIngredientsSlider on %s', (_, width) => {
  const onSelect = jest.fn();
  const onChangeQuantity = jest.fn();

  const renderSlider = () =>
    render(
      <CartIngredientsSlider
        items={items}
        selectedIds={[]}
        onSelect={onSelect}
        onChangeQuantity={onChangeQuantity}
      />,
    );

  beforeEach(() => {
    jest.clearAllMocks();
    (useWindowDimensions as jest.Mock).mockReturnValue({ width, height: 800 });
  });

  it('renders every ingredient with its quantity', () => {
    const { getByText } = renderSlider();
    expect(getByText('A')).toBeTruthy();
    expect(getByText('B')).toBeTruthy();
    expect(getByText('2')).toBeTruthy();
  });

  it('selects an ingredient on press', () => {
    const { getByText } = renderSlider();
    fireEvent.press(getByText('A'));
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it('changes quantity with the stepper', () => {
    const { getAllByText } = renderSlider();
    fireEvent.press(getAllByText('remove')[0]);
    expect(onChangeQuantity).toHaveBeenLastCalledWith(1, -1);
    fireEvent.press(getAllByText('add')[1]);
    expect(onChangeQuantity).toHaveBeenLastCalledWith(2, 1);
    expect(onSelect).not.toHaveBeenCalled();
  });
});
