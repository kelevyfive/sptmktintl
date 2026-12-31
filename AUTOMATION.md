# Controlling the Automated Feed Updates

Daily updates run at **7:30 AM EDT** (6:30 AM EST) via GitHub Actions. They are **on** unless you turn them off.

## Turn OFF automation (pause daily updates)

1. In the repository, go to **Settings** → **Secrets and variables** → **Actions**
2. Open the **Variables** tab (not Secrets)
3. Click **New repository variable**
4. Name: `ENABLE_AUTO_FETCH`, value: `false`
5. Click **Add variable**

You can still run a fetch by hand.

## Turn ON automation (resume daily updates)

Delete that variable, or set it to `true`.

## Manually trigger a fetch (anytime)

Even if automation is OFF, you can manually fetch right now:

1. Go to **Actions** tab
2. Click **Daily Market Data Fetch**
3. Click **Run workflow** → **Run workflow**

The fetch will run immediately and update the feed.

## Check if automation is running

Go to **Actions** tab → **Daily Market Data Fetch**

- **Green checkmarks** = Successful daily runs
- **Red X** = Run failed (check logs for errors)
- **Skipped** = Daily updates are off

## Why would you disable automation?

- **Debugging** — Test changes locally before they auto-publish
- **Maintenance** — Pause updates while you modify sources or fix issues
- **Cost control** — GitHub Actions has free tier limits (though this workflow is lightweight)
- **Manual control** — Only update when you explicitly choose to

## Default behavior

If you don't set the `ENABLE_AUTO_FETCH` variable, daily updates are **ON**. An older secret with the same name is ignored.
