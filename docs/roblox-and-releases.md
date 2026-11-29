# Roblox Studio and release maintenance

## Roblox Studio MCP

Enable the MCP server in Roblox Studio, open the place you want to work on, and run:

```bash
codex-chatgpt-web roblox connect
codex-chatgpt-web roblox status
```

On Windows, `connect` registers Studio's launcher with Codex. If Studio has already registered
`Roblox_Studio`, the command reuses that entry. `status` reports whether the Codex registration
is enabled. Restart Codex after a new registration. For Web-backed models, use Full mode with
the tool connector. Start with a read-only request such as “List my open Roblox Studio places.”

## Releases and updates

Launcher builds from this fork check [CacheNetworks releases](https://github.com/cachenetworks/codex-chatgpt-web/releases)
on startup and every six hours. When a release is available, **Settings → Updates** lets you
install it after the launcher verifies the installer against the release checksum.

The release workflow builds and publishes the installers when a maintainer pushes a new
version tag that matches the package versions. From a checkout of the fork:

```bash
gh auth status
gh repo view cachenetworks/codex-chatgpt-web --json viewerPermission
bun run check-version
```

After updating the version and committing the release, push the commit and its matching
`v<version>` tag to the fork. Use `gh run list --workflow release.yml` to find the build and
`gh release view v<version>` to verify publication.

Keep local tokens in an ignored `.env` or `.env.local` file when the application supports it.
For GitHub Actions, use a repository or environment secret. GitHub CLI prompts for the value
when you run `gh secret set SECRET_NAME --repo cachenetworks/codex-chatgpt-web` interactively, so the
value stays out of the command line. The release workflow already uses its built-in GitHub token.
