# Domain Setup — kdecena.cv

Portfolio domain connected to Vercel. Written so the fix can be repeated
or debugged later without re-deriving it.

## Final working configuration

Domain:        kdecena.cv
Registrar:     Ola.cv (nameservers ns1.hola.cv / ns2.hola.cv)
Hosting:       Vercel (project: portfolio-kenji-six.vercel.app)
GitHub repo:   github.com/whiskey420oz/portfolio_kenji

DNS records (at Ola.cv):
  Type   Name  Content
  ----   ----  -------
  A      @     216.198.79.1
  CNAME  www   fcca1f9857e5a181.vercel-dns-01.com

Behavior:
  https://www.kdecena.cv  -> serves the site (200)
  https://kdecena.cv      -> 308 redirects to www

## Steps that were taken

1. Registered kdecena.cv at Ola.cv (Dec 12, 2026). Confirmation email
   from Ola.cv ("Your new .CV is registered").
2. In Vercel: Project -> Settings -> Domains -> Add kdecena.cv and
   www.kdecena.cv (Production).
3. First DNS setup at Ola.cv (generic Vercel targets):
     A      @    76.76.21.21
     CNAME  www  cname.vercel-dns.com
   Site came online on www; apex redirected 308 to www.
4. Vercel then showed "DNS Change Recommended" with project-specific
   values. Updated both records at Ola.cv to:
     A      @    216.198.79.1
     CNAME  www  fcca1f9857e5a181.vercel-dns-01.com
5. Apex turned green immediately. www showed "Invalid Configuration"
   for a while even though public DNS already returned the new CNAME
   and https://www.kdecena.cv served 200. This was propagation lag in
   Vercel's checker, not a config error. Fix: wait, then click the
   refresh (recheck) icon on the www row in Vercel.

## False alarm: Namecheap "expired" page

A Namecheap page claiming "Domain registration has expired" appeared
when looking the domain up. It is NOT the registrar and NOT the live
site: kdecena.cv was never registered through Namecheap. That page is
Namecheap's marketplace/expired-listing page. Ignore it; do not pay
or renew anything there. The real registrar is Ola.cv.

Local stale-cache variant of the same confusion: a browser/ISP DNS
cache can briefly show an old parking page after DNS changes. Hard
refresh (Ctrl+F5) or test in an incognito window to confirm.

## Verify anytime (PowerShell)

    Resolve-DnsName kdecena.cv -Type A -Server 1.1.1.1
    Resolve-DnsName www.kdecena.cv -Type CNAME -Server 1.1.1.1
    curl.exe -s -o NUL -w "%{http_code}\n" https://www.kdecena.cv
    curl.exe -sI https://kdecena.cv | Select-String -Pattern 'HTTP/|location'

Expected: A 216.198.79.1, CNAME fcca1f9857e5a181.vercel-dns-01.com,
www = 200, apex = 308 to www.

## Renewal / maintenance notes

- Renew kdecena.cv at Ola.cv before Dec 2027 (1-year registration).
- Nothing to renew at Namecheap. Ever.
- After any DNS change, allow propagation time (minutes to ~2h for .cv)
  before judging Vercel warnings; use the refresh icon to recheck.
- Optional: make the apex the primary domain in Vercel
  (Domains -> ... -> Set as Primary) so www redirects to kdecena.cv
  instead of the current direction.
- Optional: set Vercel env var NEXT_PUBLIC_SITE_URL=https://kdecena.cv
  and redeploy, so Open Graph/canonical URLs use the apex domain.
