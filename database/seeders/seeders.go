package seeders

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database},
}

func database(ctx context.Context) error {
	permission := models.Permission{Name: "dashboard.view", Label: "View dashboard"}
	if err := model.Create(ctx, &permission); err != nil {
		return err
	}

	role := models.Role{Name: "admin", Label: "Administrator", Active: true}
	if err := model.Create(ctx, &role); err != nil {
		return err
	}

	if err := model.Attach(ctx, &role, "permissions", permission.ID); err != nil {
		return err
	}

	user, err := factories.User.Create(ctx, func(user *models.User) {
		user.Name = "Test User"
		user.Email = "test@example.com"
		user.Active = true
	})
	if err != nil {
		return err
	}

	_, err = model.Sync(ctx, &user, "roles", []int64{role.ID})
	return err
}
