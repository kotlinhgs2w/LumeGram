# Security policy

## Secrets

- Never commit Supabase service-role keys, database passwords, private signing keys, keystores, access tokens or user credentials.
- Mobile builds may contain only the Supabase project URL and publishable/anon key. These are public client configuration values; database access must be protected by Row Level Security.
- Store CI signing credentials only in GitHub Actions secrets when release signing is introduced.

## Database

- Enable Row Level Security on every user-data table.
- Validate authorization in database policies or trusted server functions; never rely on hidden UI controls.
- Keep privileged service credentials on trusted server infrastructure only.

## Reporting

Do not publish exploitable security issues with personal data or secrets. Report them privately to the repository owner.
