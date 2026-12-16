# Tawiah Ventures
Test on a computer: `npm install`, then `ADMIN_PASSWORD=choose-a-strong-one npm start`. Shop: http://localhost:3000, admin: /admin

## Put it online
1. Create a free database at neon.tech and copy its connection string.
2. Upload this folder to a GitHub repository.
3. On render.com create a Web Service from it. Build command: `npm install`. Start command: `npm start`.
4. Add environment variables `ADMIN_PASSWORD` (8+ characters) and `DATABASE_URL` (from Neon).
5. Open your Render link, then /admin to add pictures and check prices.

## Vercel (testing)
Import the GitHub repository at vercel.com, add `ADMIN_PASSWORD` and `DATABASE_URL` (Neon pooled connection string), then Deploy. Open /admin.html to log in. Vercel's Hobby plan is for non-commercial use only.
