package service

import (
	"foodapp/database"
	"foodapp/models"
)

const (
	dishColumns       = "id, name, preparation_time, calories, fats, carbs, proteins, category, created_at, instruction, substr(image, 1, 1) AS image"
	ingredientColumns = "id, name, substr(image, 1, 1) AS image"
)

func FindDishes(conditions ...any) ([]models.DishWithIngredients, error) {
	var dishes []models.Dish
	if err := database.DB.Select(dishColumns).Find(&dishes, conditions...).Error; err != nil {
		return nil, err
	}

	dishIDs := make([]uint, len(dishes))
	for i, dish := range dishes {
		dishIDs[i] = dish.ID
	}

	var links []models.DishIngredient
	if err := database.DB.Where("dish_id IN ?", dishIDs).Order("id").Find(&links).Error; err != nil {
		return nil, err
	}

	ingredientIDs := make([]uint, len(links))
	for i, link := range links {
		ingredientIDs[i] = link.IngredientID
	}

	ingredients, err := FindIngredients(ingredientIDs)
	if err != nil {
		return nil, err
	}

	byDish := make(map[uint][]models.IngredientDetails, len(dishes))
	for _, id := range dishIDs {
		byDish[id] = []models.IngredientDetails{}
	}
	for _, link := range links {
		if ingredient, ok := ingredients[link.IngredientID]; ok {
			byDish[link.DishID] = append(byDish[link.DishID], models.IngredientDetails{
				IngredientResponse: ingredient,
				Quantity:           link.Quantity,
			})
		}
	}

	result := make([]models.DishWithIngredients, len(dishes))
	for i, dish := range dishes {
		result[i] = models.DishWithIngredients{Dish: dish, Ingredients: byDish[dish.ID]}
	}
	return result, nil
}

func FindDishesByID(ids []uint) (map[uint]models.DishWithIngredients, error) {
	dishes, err := FindDishes("id IN ?", ids)
	if err != nil {
		return nil, err
	}

	byID := make(map[uint]models.DishWithIngredients, len(dishes))
	for _, item := range dishes {
		byID[item.Dish.ID] = item
	}
	return byID, nil
}

func FindIngredients(ids []uint) (map[uint]models.IngredientResponse, error) {
	var ingredients []models.Ingredient
	if err := database.DB.Select(ingredientColumns).Find(&ingredients, "id IN ?", ids).Error; err != nil {
		return nil, err
	}

	byID := make(map[uint]models.IngredientResponse, len(ingredients))
	for _, ingredient := range ingredients {
		byID[ingredient.ID] = ingredient.ToResponse()
	}
	return byID, nil
}
