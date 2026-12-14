# Cloudflare Workers Builds

A site served by a Cloudflare Worker, built and deployed by Workers Builds from the GitHub repository. The
Worker's settings live in the Cloudflare dashboard, and the user changes them. `wrangler.jsonc` in the
repository holds the Worker's config.

## The build

Under the Worker's **Settings**, **Build**:

- **The production branch is `develop`.** Every push to it, such as a merged PR, builds and deploys the
  site.
- **The build command** is `yarn build`, and **the deploy command** is `npx wrangler deploy`, which reads
  `wrangler.jsonc`.
- **Builds of other branches are off.** A pull request gets no deploy preview. CI, or the author, runs the
  gate instead.
- **Build watch paths**, when set, start a build only for a push that changes a matching file. A push
  that changes only documentation then starts no build, which is expected. When a merge into `develop`
  started no build, check the watch paths before anything else.

`wrangler.jsonc` opens with a comment that says how the site is deployed, so the repository and the
dashboard tell the same story:

```jsonc
// <What the Worker serves, such as the static export, and what it answers itself.>
// Workers Builds runs `yarn build`, then `npx wrangler deploy`, for every push to develop.
```

## Keys

| Kind | Where | Example |
|---|---|---|
| A value the build reads, such as a public site key | A build variable of Workers Builds | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` |
| A value the Worker reads at runtime | A secret of the Worker | `TURNSTILE_SECRET_KEY` |
| A local value for `wrangler dev` | `.dev.vars`, ignored by git | the provider's test keys |

The repository names each key and says where it is set, in `CONTRIBUTING.md`. It never holds a value.

## The rollback

A broken deploy is rolled back under the Worker's **Deployments**, to the previous version. The rollback
takes effect at once, without a build. Then the fix lands in a PR, which deploys again.

## A deploy hook

When another repository changes the site without a change here, such as a package release that the site
syncs its docs from, that repository's release workflow calls the Worker's deploy hook once it has
published. The hook is a secret of the other repository, never a value in this one. When the call fails,
the user retries the latest build of `develop` in the dashboard.
