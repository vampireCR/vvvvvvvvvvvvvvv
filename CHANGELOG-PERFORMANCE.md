# Performance optimization pass

This pass targets the static browser app and Supabase client without changing the database schema or RLS policies.

- Added UUID-keyed in-memory profile lookup to avoid repeated linear scans of `S.users`.
- Added a per-peer message index reused between message-list and conversation renders; chat history is no longer re-filtered and sorted on every open.
- Added 50-row timestamp-cursor loading for older direct-message history when the chat scroll reaches the top. The initial recent-message hydration remains unchanged, and previously loaded messages remain in memory when switching chats.
- Deduplicated concurrent single-file Signed URL requests and reused the existing signed URL cache.
- Made the Realtime channel lifecycle idempotent for the current authenticated user.
- Bumped the service-worker shell cache to v61 and the cloud module URL to v64.
- Added `test:performance` regression checks and included them in `npm run verify`.

No SQL migrations, RLS policy changes, or public-bucket changes are included.
