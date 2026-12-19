import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import CartItem from '@/components/CartItem';

const item = {
  ingredient: { id: 1, name: 'Tomato', image: 'a' },
  quantity: 2,
};

describe('CartItem', () => {
  const onSelect = jest.fn();
  const onChangeQuantity = jest.fn();

  const renderItem = () =>
    render(
      <CartItem
        item={item}
        selected={false}
        onSelect={onSelect}
        onChangeQuantity={onChangeQuantity}
      />,
    );

  beforeEach(() => jest.clearAllMocks());

  it('shows the quantity and selects on press', () => {
    const { getByText } = renderItem();
    expect(getByText('2')).toBeTruthy();
    fireEvent.press(getByText('Tomato'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('changes the quantity without selecting', () => {
    const { getByLabelText } = renderItem();
    fireEvent.press(getByLabelText('One less Tomato'));
    expect(onChangeQuantity).toHaveBeenLastCalledWith(-1);
    fireEvent.press(getByLabelText('One more Tomato'));
    expect(onChangeQuantity).toHaveBeenLastCalledWith(1);
    expect(onSelect).not.toHaveBeenCalled();
  });
});
