package policies

import (
	"go.laravel.com/auth"
	"go.laravel.com/web"

	"app/authorization"
	"app/models"
)

func Permission(r *web.Request, name string) auth.Ability[models.User] {
	return func(user *models.User) error {
		allowed, err := authorization.Has(r, user, name)
		if err != nil {
			return err
		}

		return auth.Allow(allowed)
	}
}
