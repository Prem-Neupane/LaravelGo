package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addActiveToUsers(ctx context.Context) error {
	return schema.Alter(ctx, "users", func(table *schema.Blueprint) {
		table.Boolean("active").Default(true)
	})
}
