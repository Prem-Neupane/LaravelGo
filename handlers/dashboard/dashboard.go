package dashboard

import (
	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/policies"
)

func Show(r *web.Request) *web.Response {
	if err := auth.Authorize(r, policies.Permission(r, "dashboard.view")); err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Dashboard", inertia.Props{})
}
