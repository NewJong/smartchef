package models

type Ingredient struct {
	ID    uint `gorm:"primaryKey"`
	Name  string
	Image []byte `gorm:"type:longblob"`
}

type IngredientResponse struct {
	ID    uint   `json:"id"`
	Name  string `json:"name"`
	Image string `json:"image,omitempty"`
}

type IngredientDetails struct {
	IngredientResponse
	Quantity float64 `json:"quantity"`
}

type IngredientRequest struct {
	Name  string `json:"name"`
	Image []byte `json:"image,omitempty" swaggertype:"string" format:"base64"`
}
