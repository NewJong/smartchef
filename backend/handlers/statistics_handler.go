package handlers

import (
	"foodapp/database"
	"foodapp/middleware"
	"foodapp/models"
	"foodapp/service"
	"time"

	"github.com/gofiber/fiber/v2"
)

// @Summary Get statistics
// @Description Get dishes eaten by the current user, newest first
// @Tags statistics
// @Produce json
// @Security ApiKeyAuth
// @Param user_id path int true "User ID"
// @Success 200 {array} models.StatisticsResponse
// @Failure 403 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /statistics/get/{user_id} [get]
func GetStatistics(c *fiber.Ctx) error {
	if err := requireOwnID(c); err != nil {
		return err
	}

	var stats []models.Statistics
	err := database.DB.
		Where("user_id = ?", middleware.UserID(c)).
		Order("created_at DESC, id DESC").
		Find(&stats).Error
	if err != nil {
		return serverError("Failed to fetch statistics")
	}

	dishIDs := make([]uint, len(stats))
	for i, stat := range stats {
		dishIDs[i] = stat.DishID
	}
	dishes, err := service.FindDishesByID(dishIDs)
	if err != nil {
		return serverError("Failed to fetch statistics")
	}

	response := []models.StatisticsResponse{}
	for _, stat := range stats {
		if dish, ok := dishes[stat.DishID]; ok {
			response = append(response, models.StatisticsResponse{
				ID:                  stat.ID,
				UserID:              stat.UserID,
				CreatedAt:           stat.CreatedAt,
				DishWithIngredients: dish,
			})
		}
	}
	return c.JSON(response)
}

// @Summary Add dish to statistics
// @Description Record that the current user has eaten a dish
// @Tags statistics
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param request body models.StatisticsRequest true "Dish"
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /statistics/add [post]
func AddStatistics(c *fiber.Ctx) error {
	req, err := parseBody[models.StatisticsRequest](c)
	if err != nil {
		return err
	}
	if !exists[models.Dish](req.DishID) {
		return notFound("Dish not found")
	}

	record := models.Statistics{
		DishID:    req.DishID,
		UserID:    middleware.UserID(c),
		CreatedAt: time.Now(),
	}
	if err := database.DB.Create(&record).Error; err != nil {
		return serverError("Failed to add dish to statistics")
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "Dish added to statistics successfully",
		"id":      record.ID,
	})
}

// @Summary Remove statistics record
// @Description Remove a record from the current user's statistics
// @Tags statistics
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param request body models.StatisticsRequestDelete true "Record"
// @Success 200 {object} map[string]string
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /statistics/remove [delete]
func RemoveStatistics(c *fiber.Ctx) error {
	req, err := parseBody[models.StatisticsRequestDelete](c)
	if err != nil {
		return err
	}
	if req.ID == 0 {
		return badRequest("Statistics ID is required")
	}

	result := database.DB.
		Where("id = ? AND user_id = ?", req.ID, middleware.UserID(c)).
		Delete(&models.Statistics{})
	if result.Error != nil {
		return serverError("Failed to delete statistics record")
	}
	if result.RowsAffected == 0 {
		return notFound("No statistics record found for given ID and user")
	}
	return c.JSON(fiber.Map{"message": "Statistics record deleted successfully"})
}
