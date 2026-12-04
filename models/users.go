package models

import (
	"context"

	"go.laravel.com/auth"
	"go.laravel.com/model"
)

type Users struct {
	auth.ModelUsers[User]
}

func (Users) Find(ctx context.Context, id string) (*User, error) {
	user, err := model.Query[User]().Where("active", "=", true).Find(ctx, id)
	return auth.Found(&user, err)
}

func (Users) FindForLogin(ctx context.Context, login string) (*User, error) {
	user, err := model.Query[User]().Where("active", "=", true).Where("email", "=", login).First(ctx)
	return auth.Found(&user, err)
}
