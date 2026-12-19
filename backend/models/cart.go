package models

type Cart struct {
	ID           uint `gorm:"primaryKey" json:"id"`
	UserID       uint `json:"user_id" gorm:"constraint:OnDelete:CASCADE;"`
	IngredientID uint `json:"ingredient_id" gorm:"constraint:OnDelete:CASCADE;"`
	Quantity     int  `json:"quantity"`
}

type CartRequest struct {
	IngredientID uint `json:"ingredient_id"`
	Quantity     int  `json:"quantity"`
}

type CartResponse struct {
	ID         uint               `json:"id"`
	UserID     uint               `json:"user_id"`
	Ingredient IngredientResponse `json:"ingredient"`
	Quantity   int                `json:"quantity"`
}
