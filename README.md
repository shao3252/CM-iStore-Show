# CM-iStore-Show

A premium smartphone showroom for Tanzania. Customers can browse phones, see separate New and Used prices in TSh, and contact the seller directly on WhatsApp.

## Current setup
- Brand: CM-iStore-Show
- Business WhatsApp: +255 799 178 372
- Currency: TSh (TZS)
- Product categories: New, Used, or New & Used
- Frontend: HTML, CSS and vanilla JavaScript
- Root files: `index.html`, `style.css`, `app.js`, `README.md`

## Product catalogue
The catalogue starts empty so the site does not display imaginary stock or unverified prices. Each product supports brand, model, image URL, separate New and Used prices, stock status, and short specifications. At least one price must be entered.

## Admin and security
The selected admin approach is username/password login plus database-controlled admin roles. The public static frontend does not enable admin sign-in yet. Connect a backend such as Supabase Auth and enforce admin permissions with database Row Level Security before enabling it.

Never put admin passwords, service-role keys, or database secrets in public JavaScript. The current product manager preview stores changes only in the current browser's local storage; it does not publish shared products to other visitors.

## Deploy
GitHub Pages can host the static showroom preview. A backend is still required for shared catalogue management and secure admin accounts.