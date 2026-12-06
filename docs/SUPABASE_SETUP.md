# Supabase project setup

The repository includes a local Supabase configuration and an initial SQL migration, but it is not yet linked to a hosted Supabase project.

1. Create a Supabase project using the provider's dashboard.
2. Keep the database password private.
3. Copy the project URL and publishable/anon key into a local `.env` file based on `.env.example`.
4. Install the Supabase CLI locally and authenticate.
5. Link the project, then review and apply the migration:

   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase db push
   ```

6. Verify the resulting tables and RLS policies in the dashboard.
7. Configure email authentication and redirect URLs for the LumeGram app scheme.

Do not paste credentials into chat or commit them to Git. The service-role key must never be shipped in the Android app.

Until the project is created and its public client configuration is provided locally, hosted authentication and data access cannot be tested.
