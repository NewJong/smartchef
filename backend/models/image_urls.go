package models

import (
	"encoding/json"
	"fmt"
)

func (d Dish) MarshalJSON() ([]byte, error) {
	type alias Dish
	return json.Marshal(struct {
		alias
		Image string `json:"image,omitempty"`
	}{alias(d), imagePath("dish", d.ID, d.Image)})
}

func (i Ingredient) ToResponse() IngredientResponse {
	return IngredientResponse{
		ID:    i.ID,
		Name:  i.Name,
		Image: imagePath("ingredient", i.ID, i.Image),
	}
}

func imagePath(kind string, id uint, image []byte) string {
	if len(image) == 0 {
		return ""
	}
	return fmt.Sprintf("/images/%s/%d", kind, id)
}
