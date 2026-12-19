package handlers

import (
	"errors"
	"foodapp/database"

	"github.com/gofiber/fiber/v2"
)

func ErrorHandler(c *fiber.Ctx, err error) error {
	status := fiber.StatusInternalServerError
	message := "Internal server error"

	var httpErr *fiber.Error
	if errors.As(err, &httpErr) {
		status, message = httpErr.Code, httpErr.Message
	}
	return c.Status(status).JSON(fiber.Map{"error": message})
}

func badRequest(message string) error {
	return fiber.NewError(fiber.StatusBadRequest, message)
}

func notFound(message string) error {
	return fiber.NewError(fiber.StatusNotFound, message)
}

func serverError(message string) error {
	return fiber.NewError(fiber.StatusInternalServerError, message)
}

func parseBody[T any](c *fiber.Ctx) (T, error) {
	var body T
	if err := c.BodyParser(&body); err != nil {
		return body, badRequest("Invalid request body")
	}
	return body, nil
}

func exists[T any](id uint) bool {
	var count int64
	database.DB.Model(new(T)).Where("id = ?", id).Count(&count)
	return count > 0
}
