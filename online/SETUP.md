# Turning on online saving (shared maps, clans, season pass)

1. Make a free account at supabase.com and create a new project (any name, any region near you).
2. In the project, open **SQL Editor**, paste everything from `online/schema.sql`, and press **Run**.
3. Open **Authentication > Sign In / Providers** and turn on **Allow anonymous sign-ins**, then save.
4. Open **Project Settings > API** (or **API Keys**). Copy the **Project URL** and the **publishable** (anon) key.
5. On GitHub, open `online/config.js` on the games branch, press the pencil, paste the two values between the quotes, and commit.

Never paste the **secret** or **service_role** key anywhere. The games only need the publishable one.
