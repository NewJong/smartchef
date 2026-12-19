package handlers

import (
	"foodapp/database"
	"foodapp/middleware"
	"foodapp/models"
	"foodapp/service"

	"github.com/gofiber/fiber/v2"
)

// @Summary Add favorite dish
// @Description Add a dish to the current user's favorites
// @Tags favorites
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param request body models.FavoriteDishRequest true "Favorite dish request"
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 409 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /favorites-dishes/add [post]
func AddFavoriteDish(c *fiber.Ctx) error {
	req, err := parseBody[models.FavoriteDishRequest](c)
	if err != nil {
		return err
	}

	favorite := models.FavoriteDish{UserID: middleware.UserID(c), DishID: req.DishID}
	result := database.DB.Where(&favorite, "UserID", "DishID").FirstOrCreate(&favorite)
	if result.Error != nil {
		return serverError("Failed to add dish to favorites")
	}
	if result.RowsAffected == 0 {
		return fiber.NewError(fiber.StatusConflict, "Dish already in favorites")
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "Dish added to favorites successfully",
		"id":      favorite.ID,
	})
}

// @Summary Delete favorite dish
// @Description Remove a dish from the current user's favorites
// @Tags favorites
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param request body models.FavoriteDishRequest true "Favorite dish request"
// @Success 200 {object} map[string]string
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /favorites-dishes/delete [delete]
func DeleteFavoriteDish(c *fiber.Ctx) error {
	req, err := parseBody[models.FavoriteDishRequest](c)
	if err != nil {
		return err
	}

	result := database.DB.
		Where("user_id = ? AND dish_id = ?", middleware.UserID(c), req.DishID).
		Delete(&models.FavoriteDish{})
	if result.Error != nil {
		return serverError("Failed to remove dish from favorites")
	}
	if result.RowsAffected == 0 {
		return notFound("Favorite dish not found")
	}
	return c.JSON(fiber.Map{"message": "Dish removed from favorites successfully"})
}

// @Summary Get user's favorite dishes
// @Description Get all favorite dishes of the current user
// @Tags favorites
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} map[string][]models.DishWithIngredients
// @Failure 500 {object} map[string]string
// @Router /favorites-dishes/get [get]
func GetUserFavoriteDishes(c *fiber.Ctx) error {
	var dishIDs []uint
	err := database.DB.Model(&models.FavoriteDish{}).
		Where("user_id = ?", middleware.UserID(c)).
		Order("id").
		Pluck("dish_id", &dishIDs).Error
	if err != nil {
		return serverError("Failed to fetch favorite dishes")
	}

	dishes, err := service.FindDishesByID(dishIDs)
	if err != nil {
		return serverError("Failed to fetch favorite dishes")
	}

	favorites := []models.DishWithIngredients{}
	for _, id := range dishIDs {
		if dish, ok := dishes[id]; ok {
			favorites = append(favorites, dish)
		}
	}
	return c.JSON(fiber.Map{"favorite_dishes": favorites})
}
