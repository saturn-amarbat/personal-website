# SATURNMADE development

Use a fresh clone of `saturn-amarbat/personal-website` and Node.js 24.x. Install from the lockfile and start the dev server.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Make and review a change

1. On a clean checkout, start from the latest `main` with `git switch main`, `git pull --ff-only`, and `git switch -c feat/project-update`. Edit project data in [src/content/projects.js](src/content/projects.js). Profile, education, and experience live in [src/content/profile.js](src/content/profile.js).
2. Review the diff and run the checks below before committing. Stage files by name and review `git diff --cached`. Run the privacy check again before pushing so it also sees anything newly staged or committed.
3. Once Saturn approves publishing the branch, push it with `git push -u origin feat/project-update` and open a pull request into `main`.
4. Wait for **Portfolio checks**. Open the Vercel Preview from its pull-request comment or deployment check. Confirm it corresponds to the latest commit, then check the change on mobile and desktop. Vercel Authentication may require signing in. [Vercel for GitHub](https://vercel.com/docs/git/vercel-for-github)
5. Saturn reviews and merges the PR once CI and the preview pass. Vercel builds branches for Preview and builds `main` for Production. Automatic production-domain assignment is OFF, so the custom domains continue serving the current production deployment.

```sh
git diff --check
git diff --cached --check
npm run check:privacy
npm run lint
npm audit --omit=dev
npm run build
npm run check:production
```

## Release and recover

1. Find the **READY** Vercel deployment with target **Production** and the merged commit's exact SHA. Check the URL for that build, including the changed content, key links, media, and the approved résumé. A Preview deployment uses Preview configuration. Validate the Production-targeted build from `main` before promotion. [Vercel promotion](https://vercel.com/docs/deployments/promoting-a-deployment)
2. For a website release, Saturn explicitly promotes that exact ID in the Vercel dashboard or via `vercel promote <deployment-id> --scope saturn-amarbats-projects`. Keep automatic domain assignment OFF. A documentation-only merge can leave its Production build staged unless website behavior changes.
3. Check both custom aliases in Vercel. Verify the apex redirects to HTTPS www, the homepage is indexable, and the résumé download matches the approved hash with `X-Robots-Tag: noindex`. Smoke-test the changed content, mobile layout, links and recordings. Vercel can add a separate noindex header on its unique deployment URLs. [Vercel response headers](https://vercel.com/docs/headers/response-headers#x-robots-tag)
4. If a critical check fails, recover to the exact verified predecessor. Verify the recovery candidate is READY in the correct project and serves the approved résumé, then confirm both aliases and repeat the public privacy and SEO checks. See [release safeguards](docs/release-safeguards.md#recovery) for known recovery builds and fallback criteria.

## Project content

Edit the five résumé projects in [projects.js](src/content/projects.js). The StageCraft and Trials of Tempo previews use explicit media paths in the project data. Store silent MP4 recordings and 1600 × 900 WebP posters in public/media.

The web entries use matching poster and recording names in public/media. Each recording uses the project ID followed by -preview.mp4. Run npm run build followed by node scripts/audit.mjs for the three-viewport browser audit on loopback port 31881.
