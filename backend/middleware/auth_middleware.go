package middleware

import (
	"foodapp/utils"
	"strings"

	"github.com/gofiber/fiber/v2"
)

const userIDKey = "userID"

func AuthRequired(c *fiber.Ctx) error {
	token, ok := strings.CutPrefix(c.Get(fiber.HeaderAuthorization), "Bearer ")
	if !ok {
		return fiber.NewError(fiber.StatusUnauthorized, "Unauthorized - Missing or invalid authorization token")
	}

	claims, err := utils.ValidateJWT(token)
	if err != nil {
		return fiber.NewError(fiber.StatusUnauthorized, "Unauthorized - "+err.Error())
	}

	c.Locals(userIDKey, claims.UserID)
	return c.Next()
}

func UserID(c *fiber.Ctx) uint {
	return c.Locals(userIDKey).(uint)
}
