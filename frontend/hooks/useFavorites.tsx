import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { fetchData } from '@/utils/fetchData';

interface FavoritesContextProps {
  favoriteDishes: DishWithIngredients[];
  isFavorite: (dishId: number) => boolean;
  toggleFavorite: (item: DishWithIngredients) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextProps | undefined>(
  undefined,
);

export function FavoritesProvider({ children }: React.PropsWithChildren) {
  const userId = useAuth().user?.id;
  const [favoriteDishes, setFavoriteDishes] = useState<DishWithIngredients[]>(
    [],
  );

  useEffect(() => {
    setFavoriteDishes([]);
    if (!userId) return;

    let active = true;
    fetchData<{ favorite_dishes: DishWithIngredients[] }>(
      'favorites-dishes/get',
    )
      .then(data => active && setFavoriteDishes(data.favorite_dishes))
      .catch(error => console.error('Error loading favorite dishes:', error));
    return () => {
      active = false;
    };
  }, [userId]);

  const isFavorite = (dishId: number) =>
    favoriteDishes.some(({ dish }) => dish.id === dishId);

  const toggleFavorite = async (item: DishWithIngredients) => {
    const dishId = item.dish.id;
    const remove = isFavorite(dishId);
    try {
      await fetchData(
        `favorites-dishes/${remove ? 'delete' : 'add'}`,
        remove ? 'DELETE' : 'POST',
        { dish_id: dishId },
      );
      setFavoriteDishes(prev =>
        remove
          ? prev.filter(({ dish }) => dish.id !== dishId)
          : [...prev, item],
      );
    } catch (error) {
      console.error('Error updating favorites:', error);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favoriteDishes, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
