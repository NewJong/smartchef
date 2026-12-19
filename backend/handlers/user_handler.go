package handlers

import (
	"foodapp/database"
	"foodapp/middleware"
	"foodapp/models"
	"foodapp/utils"

	"github.com/gofiber/fiber/v2"
	"golang.org/x/crypto/bcrypt"
)

func requireOwnID(c *fiber.Ctx) error {
	id, err := c.ParamsInt("user_id")
	if err != nil {
		return badRequest("Invalid user ID")
	}
	if uint(id) != middleware.UserID(c) {
		return fiber.NewError(fiber.StatusForbidden, "Forbidden")
	}
	return nil
}

// @Summary Register a new user
// @Description Register a new user with the provided details
// @Tags users
// @Accept json
// @Produce json
// @Param user body models.RegisterRequest true "User registration details"
// @Success 201 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 409 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /users/register [post]
func RegisterUser(c *fiber.Ctx) error {
	req, err := parseBody[models.RegisterRequest](c)
	if err != nil {
		return err
	}
	if req.Email == "" || req.Password == "" {
		return badRequest("Email and password are required")
	}

	var sameEmail int64
	database.DB.Model(&models.User{}).Where("email = ?", req.Email).Count(&sameEmail)
	if sameEmail > 0 {
		return fiber.NewError(fiber.StatusConflict, "Email already registered")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return serverError("Failed to hash password")
	}

	user := models.User{
		UserName:     req.UserName,
		Email:        req.Email,
		PasswordHash: string(hash),
		ProfileImage: req.Image,
	}
	if err := database.DB.Create(&user).Error; err != nil {
		return serverError("Failed to create user")
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "User registered successfully",
		"user_id": user.ID,
	})
}

// @Summary Login user
// @Description Login user and get JWT token
// @Tags users
// @Accept json
// @Produce json
// @Param credentials body models.LoginRequest true "Login credentials"
// @Success 200 {object} models.LoginResponse
// @Failure 400 {object} map[string]string
// @Failure 401 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /users/login [post]
func LoginUser(c *fiber.Ctx) error {
	req, err := parseBody[models.LoginRequest](c)
	if err != nil {
		return err
	}

	var user models.User
	err = database.DB.Where("email = ?", req.Email).First(&user).Error
	if err == nil {
		err = bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password))
	}
	if err != nil {
		return fiber.NewError(fiber.StatusUnauthorized, "Invalid email or password")
	}

	token, err := utils.GenerateJWT(user.ID, user.Email)
	if err != nil {
		return serverError("Failed to generate token")
	}
	return c.JSON(models.LoginResponse{Token: token, User: user})
}

// @Summary Get user profile
// @Description Get the current user's profile information
// @Tags users
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} models.User
// @Failure 404 {object} map[string]string
// @Router /users/profile [get]
func GetUserProfile(c *fiber.Ctx) error {
	var user models.User
	if err := database.DB.First(&user, middleware.UserID(c)).Error; err != nil {
		return notFound("User not found")
	}
	return c.JSON(user)
}

// @Summary Update profile image
// @Description Update the current user's profile image
// @Tags users
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param image body models.ImageUpdateRequest true "Profile image data"
// @Success 200 {object} map[string]string
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /users/profile/image [put]
func UpdateProfileImage(c *fiber.Ctx) error {
	req, err := parseBody[models.ImageUpdateRequest](c)
	if err != nil {
		return err
	}

	user := models.User{ID: middleware.UserID(c)}
	if err := database.DB.Model(&user).Update("profile_image", req.Image).Error; err != nil {
		return serverError("Failed to update profile image")
	}
	return c.JSON(fiber.Map{"message": "Profile image updated successfully"})
}

// @Summary Delete user
// @Description Delete the current user's account
// @Tags users
// @Produce json
// @Security ApiKeyAuth
// @Param user_id path int true "User ID"
// @Success 200 {object} map[string]string
// @Failure 403 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /users/delete/{user_id} [delete]
func DeleteUser(c *fiber.Ctx) error {
	if err := requireOwnID(c); err != nil {
		return err
	}

	result := database.DB.Delete(&models.User{}, middleware.UserID(c))
	if result.Error != nil {
		return serverError("Failed to delete user")
	}
	if result.RowsAffected == 0 {
		return notFound("User not found")
	}
	return c.JSON(fiber.Map{"message": "User deleted successfully"})
}
