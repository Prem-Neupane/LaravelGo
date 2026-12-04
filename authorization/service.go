package authorization

import (
	"context"

	"go.laravel.com/db"

	"app/models"
)

func Has(ctx context.Context, user *models.User, permission string) (bool, error) {
	if user == nil || !user.Active {
		return false, nil
	}

	count, err := db.Table("permissions").
		Join("permission_role", "permissions.id", "=", "permission_role.permission_id").
		Join("role_user", "permission_role.role_id", "=", "role_user.role_id").
		Join("roles", "roles.id", "=", "role_user.role_id").
		Where("role_user.user_id", "=", user.ID).
		Where("roles.active", "=", true).
		Where("permissions.name", "=", permission).
		Count(ctx)
	if err != nil {
		return false, err
	}

	return count > 0, nil
}

func All(ctx context.Context, user *models.User) ([]string, error) {
	if user == nil || !user.Active {
		return []string{}, nil
	}

	return db.Table("permissions").
		Join("permission_role", "permissions.id", "=", "permission_role.permission_id").
		Join("role_user", "permission_role.role_id", "=", "role_user.role_id").
		Join("roles", "roles.id", "=", "role_user.role_id").
		Where("role_user.user_id", "=", user.ID).
		Where("roles.active", "=", true).
		Distinct().
		Pluck[string](ctx, "permissions.name")
}
