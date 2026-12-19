package handlers

import (
	"foodapp/database"
	"foodapp/models"
	"foodapp/service"

	"github.com/gofiber/fiber/v2"
)

// @Summary Get dish ingredients
// @Description Get all ingredients for a specific dish
// @Tags dishes-ingredients
// @Produce json
// @Param dish_id path int true "Dish ID"
// @Success 200 {array} models.DishIngredientResponse
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /dishes-ingredients/{dish_id} [get]
func GetDishIngredients(c *fiber.Ctx) error {
	dishID, err := c.ParamsInt("dish_id")
	if err != nil {
		return badRequest("Invalid dish ID")
	}

	dishes, err := service.FindDishes("id = ?", dishID)
	if err != nil {
		return serverError("Failed to fetch dish ingredients")
	}
	if len(dishes) == 0 {
		return notFound("Dish not found")
	}

	response := make([]models.DishIngredientResponse, len(dishes[0].Ingredients))
	for i, item := range dishes[0].Ingredients {
		response[i] = models.DishIngredientResponse{
			DishID:     dishes[0].Dish.ID,
			Ingredient: item.IngredientResponse,
			Quantity:   item.Quantity,
		}
	}
	return c.JSON(response)
}

// @Summary Add ingredient to dish
// @Description Attach an existing ingredient to an existing dish
// @Tags dishes-ingredients
// @Accept json
// @Produce json
// @Param request body models.AddDishIngredientRequest true "Dish, ingredient and quantity"
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /dishes-ingredients/add [post]
func AddIngredientToDish(c *fiber.Ctx) error {
	req, err := parseBody[models.AddDishIngredientRequest](c)
	if err != nil {
		return err
	}
	if !exists[models.Dish](req.DishID) {
		return notFound("Dish not found")
	}
	if !exists[models.Ingredient](req.IngredientID) {
		return notFound("Ingredient not found")
	}

	link := models.DishIngredient{
		DishID:       req.DishID,
		IngredientID: req.IngredientID,
		Quantity:     req.Quantity,
	}
	if err := database.DB.Create(&link).Error; err != nil {
		return serverError("Failed to add ingredient to dish")
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "Ingredient added to dish successfully",
		"id":      link.ID,
	})
}
