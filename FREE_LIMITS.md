# Free infrastructure limits

LumeGram is designed to avoid mandatory paid services. "Free" does not mean unlimited or guaranteed uptime.

## Current policy

- GitHub Actions: use the included workflow within the repository/account's available minutes and storage quota. No quota bypassing.
- Supabase: use the free plan only while it is available and suitable. Free projects can have resource caps and inactivity/pause policies that may change.
- Android builds: use GitHub-hosted runners; no paid EAS Build dependency.
- Realtime, Storage, database and authentication usage must stay within the selected Supabase plan limits.
- TURN/SFU infrastructure is not assumed to be free or always available. Calls that require infrastructure not provisioned by the project must report that limitation honestly.

## Before public testing

Review the current provider pricing and quotas, configure usage alerts where available, and never add a payment method or upgrade plan without the project owner's explicit decision. Do not bypass provider limits.
