# Fortune Lane

An online property-trading board game for 2–10 players. You create a room, share the link, and your workmates join from any browser, on any network.

## Put it online with Netlify (about 5 minutes, one time)

You need Node.js 20 or newer (https://nodejs.org) and a free Netlify account (https://app.netlify.com/signup).

1. Unzip this folder and open a terminal inside it.
2. Install:
   ```
   npm install
   npm install -g netlify-cli
   ```
3. Sign in (a browser window opens):
   ```
   netlify login
   ```
4. Deploy:
   ```
   netlify deploy --prod
   ```
   When asked, choose **Create & configure a new project**, pick your team and type a project name such as `fortune-lane-yourteam`. Netlify sets up the game database on the first deploy.
5. Open the address it prints, e.g. `https://fortune-lane-yourteam.netlify.app`.

If the first deploy reports a database permission error, run `netlify deploy` (without `--prod`) once, then `netlify deploy --prod` again.

## Playing

1. Open your site, make your avatar, type your name and press **Create a room**.
2. Press **Copy** next to the invite link and send it to your workmates (Slack, Teams, email).
3. They open the link, make an avatar, type a name and press **Join game**. Up to 10 players per room.
4. As host, set the room rules on the right, then press **Start game**.

Anyone who opens the link after the game starts can watch. If someone reloads or closes the tab, they reopen the same link in the same browser and are back in their seat.

## Rules in this version

- Start with $1,500 (host can change). Passing Start pays $200.
- Land on an unowned city, airport or utility: buy it, or put it up for auction (everyone bids; 10 seconds, extended by each bid).
- Own a whole country to double its base rent and build houses, then a hotel (evenly, if that setting is on).
- Airports: $25 / $50 / $100 / $200 for 1–4 owned. Utilities: 4× the dice, or 10× if you own both.
- Taxes and fines go into the Vacation pot; land on Vacation to collect it.
- Three doubles in a row, or landing on Go to prison, sends you to prison. Get out by rolling doubles, paying $50 or using a free pass. After three failed tries you pay $50 and move.
- Mortgage for half the price; paying it off costs 10% extra.
- Trade properties and cash with any player at any time from the player list.
- If you can't pay, sell buildings or mortgage. If that isn't enough, declare bankruptcy. The last player standing wins.

## How it works

- `public/` — the game page (`index.html`), the shared rules (`engine.js`) and the avatar art (`avatar.js`).
- `netlify/functions/game.mts` — the server. It checks every move against the rules and saves the room.
- `netlify/database/migrations/` — the table that stores rooms (Netlify Database / Postgres).

Each browser checks for updates about once a second, or every 4 seconds when the tab is in the background. Rooms nobody has touched for 7 days are deleted automatically.

## Cost note

Netlify Database runs on Netlify's credit-based plans, including the free one. A game of 10 players for an hour makes roughly 36,000 small requests. For occasional office games, check your credit usage under **Usage & billing** in the Netlify dashboard after your first session.
