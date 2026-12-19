package config

import (
	"log"
	"os"
	"sync"

	"github.com/joho/godotenv"
)

type Config struct {
	ServerPort string
	DBPath     string
	JWTSecret  string
}

var Load = sync.OnceValue(func() Config {
	if err := godotenv.Load(); err != nil {
		log.Println("Warning: .env file not found, using default values")
	}

	return Config{
		ServerPort: getEnv("SERVER_PORT", "8888"),
		DBPath:     getEnv("DB_PATH", "foodapp.db"),
		JWTSecret:  getEnv("JWT_SECRET", "your-super-secret-key"),
	}
})

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
