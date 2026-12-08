package handlers

import (
	"foodapp/database"
	"net/http"

	"github.com/gofiber/fiber/v2"
)

func serveImage(c *fiber.Ctx, table string) error {
	id, err := c.ParamsInt("id")
	if err != nil || id <= 0 {
		return c.SendStatus(fiber.StatusBadRequest)
	}
	var img []byte
	if err := database.DB.Table(table).Select("image").Where("id = ?", id).Row().Scan(&img); err != nil || len(img) == 0 {
		return c.SendStatus(fiber.StatusNotFound)
	}
	c.Set(fiber.HeaderContentType, http.DetectContentType(img))
	c.Set(fiber.HeaderCacheControl, "public, max-age=86400")
	return c.Send(img)
}

func GetDishImage(c *fiber.Ctx) error { return serveImage(c, "dishes") }

func GetIngredientImage(c *fiber.Ctx) error { return serveImage(c, "ingredients") }
