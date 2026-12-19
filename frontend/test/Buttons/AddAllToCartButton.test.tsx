import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import AddAllToCartButton from '@/components/Buttons/AddAllToCartButton';
import { useCart } from '@/hooks/useCart';

jest.mock('@/hooks/useCart', () => ({ useCart: jest.fn() }));

const ingredients = [
  { id: 1, name: 'Tomato', image: 'a', quantity: 2 },
  { id: 2, name: 'Egg', image: 'a', quantity: 1 },
];

describe('AddAllToCartButton', () => {
  const addIngredients = jest.fn();

  const press = async () => {
    const view = render(<AddAllToCartButton ingredients={ingredients} />);
    await act(async () => {
      fireEvent.press(view.getByText('Add all to cart'));
    });
    return view;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useCart as jest.Mock).mockReturnValue({ addIngredients });
  });

  it('adds every ingredient and confirms it for a moment', async () => {
    addIngredients.mockResolvedValue(undefined);
    const { getByText } = await press();

    expect(addIngredients).toHaveBeenCalledWith(ingredients);
    expect(getByText('Added to cart')).toBeTruthy();

    act(() => jest.advanceTimersByTime(1500));
    expect(getByText('Add all to cart')).toBeTruthy();
  });

  it('reports a failure and lets the user retry', async () => {
    const error = new Error('Failed');
    addIngredients.mockRejectedValue(error);
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    const { getByText } = await press();

    expect(getByText('Could not add')).toBeTruthy();
    expect(consoleSpy).toHaveBeenCalledWith(
      'Error adding ingredients to cart:',
      error,
    );

    act(() => jest.advanceTimersByTime(1500));
    expect(getByText('Add all to cart')).toBeTruthy();
    consoleSpy.mockRestore();
  });
});
