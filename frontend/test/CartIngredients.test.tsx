import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import CartIngredients from '@/components/CartIngredients';
import { makeIngredient } from './makeDish';

const items = [makeIngredient(1, 'Tomato'), makeIngredient(2, 'Egg')].map(
  ingredient => ({ ingredient, quantity: 1 }),
);

describe('CartIngredients', () => {
  const onSelect = jest.fn();
  const onChangeQuantity = jest.fn();

  const renderList = (selectedIds: number[] = []) =>
    render(
      <CartIngredients
        items={items}
        selectedIds={selectedIds}
        onSelect={onSelect}
        onChangeQuantity={onChangeQuantity}
      />,
    );

  beforeEach(() => jest.clearAllMocks());

  it('opens and closes the list', () => {
    const { getByText, queryByText } = renderList();
    expect(queryByText('Tomato')).toBeNull();

    fireEvent.press(getByText('Ingredients'));
    expect(getByText('Tomato')).toBeTruthy();

    fireEvent.press(getByText('Ingredients'));
    act(() => jest.runOnlyPendingTimers());
    expect(queryByText('Tomato')).toBeNull();
  });

  it('passes the ingredient id to the handlers', () => {
    const { getByText, getByLabelText } = renderList();
    fireEvent.press(getByText('Ingredients'));
    fireEvent.press(getByText('Egg'));
    expect(onSelect).toHaveBeenCalledWith(2);
    fireEvent.press(getByLabelText('One more Tomato'));
    expect(onChangeQuantity).toHaveBeenCalledWith(1, 1);
  });

  it('says how many ingredients are chosen', () => {
    expect(renderList().getByText('2 in the cart')).toBeTruthy();
    expect(renderList([2]).getByText('1 of 2 chosen')).toBeTruthy();
  });
});
