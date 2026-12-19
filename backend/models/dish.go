package models

import "time"

type Dish struct {
	ID                uint      `gorm:"primaryKey" json:"id"`
	Name              string    `json:"name"`
	PreparationTime   int       `json:"preparation_time"`
	Calories          int       `json:"calories"`
	Fats              int       `json:"fats"`
	Carbs             int       `json:"carbs"`
	Proteins          int       `json:"proteins"`
	Category          string    `json:"category"`
	Image             []byte    `gorm:"type:longblob" json:"image,omitempty" swaggertype:"string"`
	CreatedAt         time.Time `json:"created_at"`
	Instruction       string    `json:"instruction"`
	VideoInstructions []byte    `gorm:"type:longblob" json:"video_instructions,omitempty" swaggertype:"string" format:"base64"`
}

type DishWithIngredients struct {
	Dish        Dish                `json:"dish"`
	Ingredients []IngredientDetails `json:"ingredients"`
}

type CreateDishRequest struct {
	Name              string                  `json:"name"`
	PreparationTime   int                     `json:"preparation_time"`
	Calories          int                     `json:"calories"`
	Fats              int                     `json:"fats"`
	Carbs             int                     `json:"carbs"`
	Proteins          int                     `json:"proteins"`
	Category          string                  `json:"category"`
	Image             []byte                  `json:"image,omitempty" swaggertype:"string" format:"base64"`
	Instruction       string                  `json:"instruction"`
	VideoInstructions []byte                  `json:"video_instructions,omitempty" swaggertype:"string" format:"base64"`
	Ingredients       []DishIngredientRequest `json:"ingredients"`
}
