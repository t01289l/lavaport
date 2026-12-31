# LavaPort (Next.js)
Run locally: `npm install && npm run dev`

## Deploy on Vercel
1. Push this folder to GitHub and import it in Vercel. No build settings needed.
2. To keep uptime history, add an Upstash Redis store from the Vercel Marketplace. It should set `KV_REST_API_URL` and `KV_REST_API_TOKEN`; if the names differ, add these two yourself. Redeploy.
3. Checks run when someone requests data. Point an uptime monitor at `/api/stats` every 5 minutes so history fills without visitors.

Without Redis, history lives in memory and resets often. Uptime covers the last 288 recorded checks.
Use Vercel Firewall if you need rate limiting.
Edit `nodes.json` to add nodes.
