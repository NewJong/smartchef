package handlers

import (
	"foodapp/database"
	"foodapp/models"

	"github.com/gofiber/fiber/v2"
)

// @Summary Add new ingredient
// @Description Add a new ingredient to the system
// @Tags ingredients
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param ingredient body models.IngredientRequest true "Ingredient details"
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /ingredients/add [post]
func AddIngredient(c *fiber.Ctx) error {
	req, err := parseBody[models.IngredientRequest](c)
	if err != nil {
		return err
	}

	ingredient := models.Ingredient{Name: req.Name, Image: req.Image}
	if err := database.DB.Create(&ingredient).Error; err != nil {
		return serverError("Failed to add ingredient")
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message":       "Ingredient added successfully",
		"ingredient_id": ingredient.ID,
	})
}
