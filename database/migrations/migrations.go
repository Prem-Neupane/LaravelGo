package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "0001_01_01_000003_add_active_to_users", Run: addActiveToUsers},
	{Name: "0001_01_01_000004_create_roles_table", Run: createRolesTable},
	{Name: "0001_01_01_000005_create_permissions_table", Run: createPermissionsTable},
	{Name: "0001_01_01_000006_create_role_user_table", Run: createRoleUserTable},
	{Name: "0001_01_01_000007_create_permission_role_table", Run: createPermissionRoleTable},
}
