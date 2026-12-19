package handlers

import (
	"foodapp/database"
	"foodapp/models"
	"foodapp/service"
	"time"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

func sendDishes(c *fiber.Ctx, conditions ...any) error {
	dishes, err := service.FindDishes(conditions...)
	if err != nil {
		return serverError("Failed to get dishes")
	}
	return c.JSON(dishes)
}

// @Summary Get all dishes
// @Description Get a list of all available dishes with their ingredients
// @Tags dishes
// @Produce json
// @Success 200 {array} models.DishWithIngredients
// @Failure 500 {object} map[string]string
// @Router /dishes [get]
func GetAllDishes(c *fiber.Ctx) error {
	return sendDishes(c)
}

// @Summary Get dishes by category
// @Description Get dishes filtered by category
// @Tags dishes
// @Produce json
// @Param q query string true "Category name"
// @Success 200 {array} models.DishWithIngredients
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /dishes/category [get]
func GetDishesByCategory(c *fiber.Ctx) error {
	category := c.Query("q")
	if category == "" {
		return badRequest("Category is required")
	}
	return sendDishes(c, "category = ?", category)
}

// @Summary Search dishes by name
// @Description Search for dishes by name
// @Tags dishes
// @Produce json
// @Param q query string true "Search query"
// @Success 200 {array} models.DishWithIngredients
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /dishes/search [get]
func SearchDishesByName(c *fiber.Ctx) error {
	query := c.Query("q")
	if query == "" {
		return badRequest("Search query parameter is required")
	}
	return sendDishes(c, "name LIKE ?", "%"+query+"%")
}

// @Summary Create new dish
// @Description Create a new dish with ingredients
// @Tags dishes
// @Accept json
// @Produce json
// @Param dish body models.CreateDishRequest true "Dish details"
// @Success 201 {object} models.Dish
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /dishes/create [post]
func CreateDish(c *fiber.Ctx) error {
	req, err := parseBody[models.CreateDishRequest](c)
	if err != nil {
		return err
	}

	dish := models.Dish{
		Name:              req.Name,
		PreparationTime:   req.PreparationTime,
		Calories:          req.Calories,
		Fats:              req.Fats,
		Carbs:             req.Carbs,
		Proteins:          req.Proteins,
		Category:          req.Category,
		Image:             req.Image,
		CreatedAt:         time.Now(),
		Instruction:       req.Instruction,
		VideoInstructions: req.VideoInstructions,
	}

	err = database.DB.Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(&dish).Error; err != nil {
			return err
		}
		if len(req.Ingredients) == 0 {
			return nil
		}

		links := make([]models.DishIngredient, len(req.Ingredients))
		for i, ingredient := range req.Ingredients {
			links[i] = models.DishIngredient{
				DishID:       dish.ID,
				IngredientID: ingredient.IngredientID,
				Quantity:     ingredient.Quantity,
			}
		}
		return tx.Create(&links).Error
	})
	if err != nil {
		return serverError("Failed to create dish")
	}

	return c.Status(fiber.StatusCreated).JSON(dish)
}
