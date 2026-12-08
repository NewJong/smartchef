package models

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
)

func DishImagePath(id uint) string       { return fmt.Sprintf("/images/dish/%d", id) }
func IngredientImagePath(id uint) string { return fmt.Sprintf("/images/ingredient/%d", id) }

func (d Dish) MarshalJSON() ([]byte, error) {
	type alias Dish
	out := struct {
		alias
		Image             string `json:"image,omitempty"`
		VideoInstructions string `json:"video_instructions,omitempty"`
	}{alias: alias(d)}
	if len(d.Image) > 0 {
		out.Image = DishImagePath(d.ID)
	}
	if len(d.VideoInstructions) > 0 {
		out.VideoInstructions = base64.StdEncoding.EncodeToString(d.VideoInstructions)
	}
	return json.Marshal(out)
}

func (i Ingredient) MarshalJSON() ([]byte, error) {
	type alias Ingredient
	out := struct {
		alias
		Image string `json:"image,omitempty"`
	}{alias: alias(i)}
	if len(i.Image) > 0 {
		out.Image = IngredientImagePath(i.ID)
	}
	return json.Marshal(out)
}
