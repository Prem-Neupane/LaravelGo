package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	authhandlers "app/handlers/auth"
	"app/handlers/dashboard"
	"app/handlers/welcome"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show)

	guest := route.Middleware(auth.RedirectIfAuthenticated{})
	guest.Get("/login", authhandlers.Create).Name("login")
	guest.Post("/login", authhandlers.Store)

	authenticated := route.Middleware(auth.Authenticate{})
	authenticated.Get("/dashboard", dashboard.Show).Name("dashboard")
	authenticated.Post("/logout", authhandlers.Destroy).Name("logout")

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
