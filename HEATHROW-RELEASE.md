# Heathrow website integration

Private integration branch `codex/heathrow-website-integration`. Baseline verified 15 December 2026 (Africa/Sao_Tome). GitHub `main` and the live Vercel alias both resolve to commit `18db068f2b120fd5c9c8868328742165247f4283`. The active production deployment is `dpl_HXXpbdLPX3PK2PjP3qgkSjb7xeyr`. The production homepage returned HTTP 200 and /heathrow returned HTTP 404 at baseline.

## Local review

Use the repository’s lockfile dependencies, then run these PowerShell commands from the integration checkout. The Stripe placeholder is used only to satisfy SDK initialization. Keep the price ID unset, which makes the local /buy route return its normal unavailable fallback before contacting Stripe.

```powershell
$master = "$HOME/.codex/visualizations/2026/12/14/01a274dc-d0af-74b0-9f26-5acbf683ef59/Heathrow-Master"
node scripts/stage-heathrow.mjs $master
$env:HEATHROW_LOCAL_PREVIEW = '1'
$env:STRIPE_SECRET_KEY = 'sk_test_local_placeholder'
npm run build
npm run start -- -H 127.0.0.1 -p 18443
```

[Integrated homepage](http://127.0.0.1:18443/) · [Direct experience](http://127.0.0.1:18443/heathrow)

The browser regression is `scripts/check-heathrow.cjs`. It uses Chrome and the installed Playwright package on `NODE_PATH`. It checks all homepage links and placement, Prelude files, the gated Archive page, the local buy fallback, the direct route and refresh, social metadata, desktop and touch initialization, portrait advice, the glasses ritual, flashlight, a reading, the correct rig, sound requests and the kennel. The previous accepted production QA remains the basis for narrative timing and replay. No tracking service was added. The existing marketing pixel is unsuitable for anonymous experience events.

## Build and asset delivery

The website keeps the gated Archive and existing purchase and Prelude flows. Its four ordinary links to /heathrow prevent the router prefetching the experience. The route rewrites to the staged standalone HTML in the same origin. HEAD checks found `model/gltf-binary` for the canine and `audio/wav` for Bark B. The HTML revalidates. The runtime uses a content-versioned directory with immutable caching. The asset loader still selects one platform variant. The soundtrack requests begin after sound activation.

The staging script checks every allowlisted runtime file against the approved production manifest, then adds route-specific metadata and portrait guidance to the entry shell. Its staged payload is 58,009,718 bytes across 58 files including both variants. A cold visit cannot request both canine variants through normal navigation. The current public Heathrow runtime footprint is **0 bytes**. The single website promotion image comes from the accepted field view. The staged directory is ignored by Git and by direct Vercel uploads. Editable sources, original archives, evidence and internal records remain outside public runtime staging.

## Release and rollback

The linked Vercel project is `thefirstresident-site` (`prj_1uDKJaJBuvzE9Q19DseAbAnh0UIM`). Its preview protection excludes custom domains. Code-only previews keep Heathrow disabled. Before publicly serving the experience, document permission covering extractable browser delivery of the modified canine GLBs and commercial use of the actual ElevenLabs source recordings and Bark B derivatives generated under the reported free plan. Previous paid-account status and credits do not establish rights for these files. Explicit authorization for a cleared runtime to enter the deployment artifact is a separate release step. Consult the approved master’s `records/RELEASE.md` and provider findings. No licensor contact or replacement work was initiated.

After clearance, prepare the allowlisted artifact through the authorized build and upload workflow. The production enable flag is `HEATHROW_RELEASE=approved`. It requires a staged entry file. Browser smoke-test the complete protected candidate before assigning the production alias. Check the live route, asset MIME types, checkout navigation without completing payment, Prelude, Archive restriction and alias-to-commit mapping after release. Physical smartphone validation is outstanding.

If a future production release regresses, roll back the production alias in Vercel to the verified READY deployment `dpl_HXXpbdLPX3PK2PjP3qgkSjb7xeyr` after confirming it is still the intended pre-release deployment. Verify both public paths and access gates, revert the integration commit on main if needed and keep the approved master available privately. No environment variable, production alias, payment setting or live website policy was changed during this integration. Additional expenditure is $0.

## Author release authorization

The author confirmed commercial usage rights for the supplied ElevenLabs recordings, including Bark B and its derivatives, and browser distribution rights for the modified canine assets. The author authorized production release. This records the author's confirmation. The original provenance records remain in the private master. Permissions were not independently verified for this release.

The manifest-verified runtime is now staged in Git for the existing Vercel Git workflow. The tracked release flag in src/lib/heathrow.ts enables both the protected branch preview and production. Earlier private-only procedures above describe the pre-clearance checkpoint. The saved Vercel deployment remains the rollback target.
