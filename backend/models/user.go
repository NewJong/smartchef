package models

type User struct {
	ID           uint   `gorm:"primaryKey" json:"id"`
	UserName     string `json:"user_name"`
	Email        string `gorm:"unique" json:"email"`
	PasswordHash string `json:"-"`
	ProfileImage []byte `gorm:"type:longblob" json:"profile_image,omitempty" swaggertype:"string" format:"base64"`
}

type RegisterRequest struct {
	UserName string `json:"user_name"`
	Email    string `json:"email"`
	Password string `json:"password"`
	Image    []byte `json:"image,omitempty" swaggertype:"string" format:"base64"`
}

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type LoginResponse struct {
	Token string `json:"token"`
	User  User   `json:"user"`
}

type ImageUpdateRequest struct {
	Image []byte `json:"image,omitempty" swaggertype:"string" format:"base64"`
}
