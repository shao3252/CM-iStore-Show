# CM-iStore-Show

A premium smartphone showroom for Tanzania. Customers can browse phone models, see separate New and Used prices when supplied, and contact the seller on WhatsApp.

## Connected backend
- Supabase project: `CM-iStore-Show`
- Project ref: `ztavhrndhlkuanfmmgxe`
- Region: `eu-west-1`
- Frontend reads the public catalogue from Supabase.
- Row Level Security is enabled on catalogue and role tables.
- Public visitors can read visible catalogue records; only authenticated store admins/staff can write catalogue records.

## Catalogue
- iPhone model directory loaded first.
- Entries initially use `catalogue` status with no prices or image unless supplied.
- Catalogue entries are model references, not a claim that the phone is in stock.
- Set stock status to `available` and enter verified New/Used prices only when actual stock and pricing are confirmed.
- Currency: TZS.
- Business WhatsApp: +255 799 178 372.

## Security and admin
- Browser code contains only the Supabase publishable key.
- Never place a service-role key, database password, or admin password in public JavaScript or GitHub.
- The public catalogue is connected; secure admin sign-in and the shared product editor are not enabled yet.
- Admin roles are stored in `public.user_roles`; assign the admin role only to the intended authenticated account.

## Files
All files remain at the repository root: `index.html`, `style.css`, `app.js`, `README.md`.


## Store administration

Open the private store sign-in route at `/Storeadmin/`. The public header does not display an admin icon. Sign in with the approved username and the password for the matching Supabase Auth account. Product changes are saved to the Supabase `products` table and protected by Row Level Security; only users with the `admin` role can manage the catalogue. Password recovery is sent through Supabase Auth to the administrator email on file.
