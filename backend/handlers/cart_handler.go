package handlers

import (
	"foodapp/database"
	"foodapp/middleware"
	"foodapp/models"
	"foodapp/service"

	"github.com/gofiber/fiber/v2"
)

// @Summary Add ingredients to cart
// @Description Add an ingredient to the current user's cart or increase its quantity
// @Tags cart
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param request body models.CartRequest true "Ingredient and quantity"
// @Success 200 {object} map[string]interface{}
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /cart/add-ingredients [post]
func AddIngredientsToCart(c *fiber.Ctx) error {
	return changeCartQuantity(c)
}

// @Summary Update ingredient quantity
// @Description Change the quantity by the given delta; the item is removed when it reaches zero
// @Tags cart
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param request body models.CartRequest true "Ingredient and quantity delta"
// @Success 200 {object} map[string]interface{}
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /cart/update-quantity [put]
func UpdateQuantityCart(c *fiber.Ctx) error {
	return changeCartQuantity(c)
}

func changeCartQuantity(c *fiber.Ctx) error {
	req, err := parseBody[models.CartRequest](c)
	if err != nil {
		return err
	}

	item := models.Cart{UserID: middleware.UserID(c), IngredientID: req.IngredientID}
	if err := database.DB.Where(&item, "UserID", "IngredientID").Limit(1).Find(&item).Error; err != nil {
		return serverError("Failed to fetch cart item")
	}

	isNew := item.ID == 0
	item.Quantity += req.Quantity

	if item.Quantity <= 0 {
		if isNew {
			return badRequest("Cannot add item with zero or negative quantity")
		}
		if err := database.DB.Delete(&item).Error; err != nil {
			return serverError("Failed to remove item from cart")
		}
		return c.JSON(fiber.Map{"message": "Ingredient removed from cart"})
	}

	if err := database.DB.Save(&item).Error; err != nil {
		return serverError("Failed to update cart")
	}

	status, message := fiber.StatusOK, "Cart updated successfully"
	if isNew {
		status, message = fiber.StatusCreated, "Ingredient added to cart successfully"
	}
	return c.Status(status).JSON(fiber.Map{"message": message, "id": item.ID})
}

// @Summary Get user's cart
// @Description Get all ingredients in the current user's cart
// @Tags cart
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {array} models.CartResponse
// @Failure 500 {object} map[string]string
// @Router /cart/get [get]
func GetUserCart(c *fiber.Ctx) error {
	var items []models.Cart
	if err := database.DB.Where("user_id = ?", middleware.UserID(c)).Order("id").Find(&items).Error; err != nil {
		return serverError("Failed to fetch cart items")
	}

	ingredientIDs := make([]uint, len(items))
	for i, item := range items {
		ingredientIDs[i] = item.IngredientID
	}
	ingredients, err := service.FindIngredients(ingredientIDs)
	if err != nil {
		return serverError("Failed to fetch cart items")
	}

	response := []models.CartResponse{}
	for _, item := range items {
		if ingredient, ok := ingredients[item.IngredientID]; ok {
			response = append(response, models.CartResponse{
				ID:         item.ID,
				UserID:     item.UserID,
				Ingredient: ingredient,
				Quantity:   item.Quantity,
			})
		}
	}
	return c.JSON(response)
}

// @Summary Clear cart
// @Description Remove all ingredients from the current user's cart
// @Tags cart
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /cart/remove-all-ingredients [delete]
func RemoveAllIngredientsCart(c *fiber.Ctx) error {
	result := database.DB.Where("user_id = ?", middleware.UserID(c)).Delete(&models.Cart{})
	if result.Error != nil {
		return serverError("Failed to delete ingredients from cart")
	}
	if result.RowsAffected == 0 {
		return notFound("Not found")
	}
	return c.JSON(fiber.Map{"message": "Deleted successfully"})
}
