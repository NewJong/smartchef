import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import DishGridCard from '@/components/dishes/DishGridCard';
import { useAuth } from '@/hooks/useAuth';
import { useFavorites } from '@/hooks/useFavorites';

jest.mock('@/hooks/useAuth', () => ({ useAuth: jest.fn() }));
jest.mock('@/hooks/useFavorites', () => ({ useFavorites: jest.fn() }));

const item = {
  dish: {
    id: 1,
    preparation_time: 2,
    calories: 3,
    fats: 4,
    carbs: 4,
    proteins: 5,
    name: 'Test Dish',
    image: 'test_image_base64',
    category: 'test_category',
    created_at: '2023-10-01T00:00:00Z',
    instruction: 'test_instruction',
  },
  ingredients: [],
};

describe('DishGridCard component', () => {
  const onPress = jest.fn();
  const onLongPress = jest.fn();
  const toggleFavorite = jest.fn();

  const renderCard = () =>
    render(
      <DishGridCard item={item} onPress={onPress} onLongPress={onLongPress} />,
    );

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({ user: null });
    (useFavorites as jest.Mock).mockReturnValue({
      isFavorite: () => false,
      toggleFavorite,
    });
  });

  it('renders image, title and info texts', () => {
    const { getByTestId, getByText } = renderCard();
    expect(getByTestId('DishCardImage').props.source.uri).toBe(
      `data:image/jpeg;base64,${item.dish.image}`,
    );
    expect(getByText('Test Dish')).toBeTruthy();
    expect(getByText('3 Kcal')).toBeTruthy();
    expect(getByText('2 Min')).toBeTruthy();
  });

  it('handles onPress and onLongPress events', () => {
    const { getByTestId } = renderCard();
    const touchable = getByTestId('DishCardTouchable');
    fireEvent.press(touchable);
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent(touchable, 'longPress');
    expect(onLongPress).toHaveBeenCalledTimes(1);
  });

  it('shows the favorite button only to logged in users', () => {
    const { queryByLabelText, rerender, getByLabelText } = renderCard();
    expect(queryByLabelText('Add to favorites')).toBeNull();

    (useAuth as jest.Mock).mockReturnValue({ user: { id: 7 } });
    rerender(<DishGridCard item={item} onPress={onPress} />);
    fireEvent.press(getByLabelText('Add to favorites'));
    expect(toggleFavorite).toHaveBeenCalledWith(item);
    expect(onPress).not.toHaveBeenCalled();
  });
});
