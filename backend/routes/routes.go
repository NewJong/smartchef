package routes

import (
	"foodapp/handlers"
	"foodapp/middleware"

	"github.com/gofiber/fiber/v2"
)

func SetupRoutes(app *fiber.App) {
	auth := middleware.AuthRequired

	users := app.Group("/users")
	users.Post("/register", handlers.RegisterUser)
	users.Post("/login", handlers.LoginUser)
	users.Get("/profile", auth, handlers.GetUserProfile)
	users.Put("/profile/image", auth, handlers.UpdateProfileImage)
	users.Delete("/delete/:user_id", auth, handlers.DeleteUser)

	dishes := app.Group("/dishes")
	dishes.Get("/", handlers.GetAllDishes)
	dishes.Get("/category", handlers.GetDishesByCategory)
	dishes.Get("/search", handlers.SearchDishesByName)
	dishes.Post("/create", handlers.CreateDish)

	dishIngredients := app.Group("/dishes-ingredients")
	dishIngredients.Get("/:dish_id", handlers.GetDishIngredients)
	dishIngredients.Post("/add", handlers.AddIngredientToDish)

	app.Post("/ingredients/add", auth, handlers.AddIngredient)

	favorites := app.Group("/favorites-dishes", auth)
	favorites.Get("/get", handlers.GetUserFavoriteDishes)
	favorites.Post("/add", handlers.AddFavoriteDish)
	favorites.Delete("/delete", handlers.DeleteFavoriteDish)

	cart := app.Group("/cart", auth)
	cart.Get("/get", handlers.GetUserCart)
	cart.Post("/add-ingredients", handlers.AddIngredientsToCart)
	cart.Put("/update-quantity", handlers.UpdateQuantityCart)
	cart.Delete("/remove-all-ingredients", handlers.RemoveAllIngredientsCart)

	statistics := app.Group("/statistics", auth)
	statistics.Get("/get/:user_id", handlers.GetStatistics)
	statistics.Post("/add", handlers.AddStatistics)
	statistics.Delete("/remove", handlers.RemoveStatistics)

	images := app.Group("/images")
	images.Get("/dish/:id", handlers.GetDishImage)
	images.Get("/ingredient/:id", handlers.GetIngredientImage)
}
