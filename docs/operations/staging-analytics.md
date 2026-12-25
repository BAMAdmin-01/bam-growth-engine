# Staging analytics

Staging does not load the production container. A separate staging container can be turned on later, and only on a non-production deploy.

Leave these off until Bailey has created the staging properties. They do not turn on GoHighLevel, Urable writes, live Stripe, or ad uploads.

## Vercel Preview

Set these on the Preview environment, not Production:

| Name | Value |
| --- | --- |
| `PRODUCTION` | `false` |
| `NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED` | `true` |
| `NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID` | The staging container id Bailey creates. Not `GTM-MJ9B24QZ`. |
| `NEXT_PUBLIC_GA4_STAGING_MEASUREMENT_ID` | Optional. The staging GA4 id, managed inside that container. Not `G-KX1PPS0SP0`. |

Do not put these production ids in the staging variables:

- `GTM-MJ9B24QZ`
- `G-KX1PPS0SP0`
- `DBK2xouT9xztehK3DBDZvg`
- `zs4z26b653`

If one of those is set, the site refuses to load a container and logs a warning. `NEXT_PUBLIC_ANALYTICS_ENABLED` and `NEXT_PUBLIC_GTM_CONTAINER_ID` stay for production only. Production and staging containers are never both mounted. Staging stays `noindex`, and `robots.txt` still disallows `/`.
