# CM-iStore-Show

A smartphone showroom for Tanzania. Visitors can browse by brand, compare indicative New and Used prices, and contact the store through WhatsApp.

## Live site
- Public showroom: https://shao3252.github.io/CM-iStore-Show/
- Admin sign-in: https://shao3252.github.io/CM-iStore-Show/Storeadmin/
- Direct admin login: https://shao3252.github.io/CM-iStore-Show/?admin=1
- WhatsApp: +255 799 178 372

## Catalogue
The Supabase catalogue includes Apple iPhone, Google Pixel, Samsung Galaxy and Sony Xperia models. Each product record supports:
- Brand and model name
- Separate New and Used price fields (TSh)
- Dubai reference price field (AED), editable by the store admin
- Product-specific image URL
- Condition, description and stock status

The public product cards use a square 1:1 image, model name, brand, New price (TSh), Used price (TSh), Dubai reference price (AED), and WhatsApp contact link. Products without a verified model image show a neutral placeholder rather than an unrelated phone picture.

**Dubai AED prices are reference listings from UAE retailers for selected models and can vary by storage, region, and offers. They are not landed Tanzania prices and exclude shipping, customs, taxes, and local handling unless a seller explicitly says otherwise. Prices are indicative starting references, not a confirmation of the store's actual selling price or stock.** Verify them with the store and adjust through the Admin Panel. Every newly added model is set to `catalogue` until its stock is confirmed. Change the stock status to `available` only when the phone is physically available.

## Admin
Open `/Storeadmin/` or use the direct admin login link above. Sign in using the approved administrator username and the password for its Supabase Auth account.

The dashboard supports adding, searching, editing and deleting products. The editor supports a preview of the product image URL, New and Used price changes, product description, condition and stock status. Product writes are protected by Supabase Row Level Security and the store admin role.

Do not put an admin password, Supabase service-role key or database password in this public repository. The browser uses only the Supabase publishable key.

## Backend
- Supabase project ref: `ztavhrndhlkuanfmmgxe`
- Region: `eu-west-1`
- Products table: `public.products`
- Admin role table: `public.user_roles`
- Public visitors can read active catalogue products; store admins can manage them.

## Files
All app files are at the repository root: `index.html`, `style.css`, `app.js`, and `README.md`. The admin redirect page is `Storeadmin/index.html`.
