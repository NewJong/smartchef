package database

import (
	"foodapp/models"
	"log"

	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
)

var DB *gorm.DB

func Connect(path string) error {
	var err error
	if DB, err = gorm.Open(sqlite.Open(path), &gorm.Config{}); err != nil {
		return err
	}
	log.Println("Connected to database successfully")
	return nil
}

func Close() {
	sqlDB, err := DB.DB()
	if err != nil {
		log.Printf("Error getting database connection: %v", err)
		return
	}
	if err := sqlDB.Close(); err != nil {
		log.Printf("Error closing database connection: %v", err)
	}
}

func Migrate() error {
	return DB.AutoMigrate(
		&models.User{},
		&models.Dish{},
		&models.Ingredient{},
		&models.DishIngredient{},
		&models.FavoriteDish{},
		&models.Cart{},
		&models.Statistics{},
	)
}
