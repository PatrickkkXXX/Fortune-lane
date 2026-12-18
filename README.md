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
   When asked, choose **Create & configure a new project**, pick your team and type a project name such as `fortune-lane-yourteam`.
5. Open the address it prints, e.g. `https://fortune-lane-yourteam.netlify.app`.

Or skip the command line: push this folder to GitHub, then in Netlify choose **Add new project → Import an existing project → GitHub** and pick the repo. Every push then redeploys automatically.

## Play on your local network (no internet needed)

One computer runs the game; everyone else on the **same Wi-Fi or office network** joins from their browser. Nothing goes to the internet.

**One-time setup on the computer that hosts:** install Node.js (LTS) from https://nodejs.org.

**Every time you play:**
1. On the host computer, double-click **start-local.bat** (Windows) or run `./start-local.sh` (Mac/Linux). A black window opens and the game opens in your browser.
2. The first time, Windows asks whether to allow Node.js on networks: tick **Private networks** and press **Allow**. Otherwise workmates can't connect.
3. Create a room and press **Copy** next to the invite link. In local mode the link uses this computer's network address (like `http://192.168.1.23:3000/#abc123`), not "localhost".
4. Send the link to your workmates. They open it in any browser on the same network.

Keep the black window open while you play; closing it stops the game. Games are saved in `local/rooms.json`, so if you restart, everyone just reopens their link and carries on.

If the link doesn't open for workmates: check they're on the same network (not guest Wi-Fi), that you allowed Node.js through the firewall, and try the other address shown under the invite link.

## Playing

1. Open your site, make your avatar, type your name and press **Create a room**.
2. Press **Copy** next to the invite link and send it to your workmates (Slack, Teams, email).
3. They open the link, make an avatar, type a name and press **Join game**. Up to 10 players per room.
4. As host, set the room rules on the right, then press **Start game**.

No one else around? As host, press **+ Add bot** in the lobby. Bots roll, buy, build, bid in auctions and answer trade offers on their own.

**Your avatar:** pick a body, face, hat and colour, or press **Add face photo (optional)** to put your own picture inside your character. The photo is shrunk to a small square and only shown to people in your room.

**Upgrading:** once you own every city in a country, a gold **▲ Upgrade** button appears on those cities on the board. Click any city you own to open its card: the Upgrade button there stays locked until you have the full set, and the card tells you which cities you still need. Upgrades go 1–4 houses, then a hotel.

**Upgrades happen on your own turn only**, to keep it fair. Selling houses and mortgaging work any time.

**In debt?** Your character cries and a red panel shows every house you can downgrade and every city you can mortgage, plus a **Fix my debt** button that does it for you. Red **▼** buttons also appear on your houses on the board. Friends can bail you out: money sent with nothing asked back arrives instantly as a gift.

**Turn timer:** each turn has 60 seconds by default (host can change it or turn it off). If you don't move in time, your turn ends.

**Loans:** as soon as you're in debt (below $0), an **Ask for a loan** button appears next to each player (and **Borrow from a player** in the debt panel). If they lend it, you get the cash now and owe it back plus 10%. Repay any time from the Loans panel. Careful: while you owe them, the lender can press **Eliminate** and knock you out of the game with a K.O. animation. The lender gets back everything you still owe, and all your cities go back to the bank for anyone to buy.

**More:** quick reactions (speech bubbles over your character), a crown on the richest player by net worth, the admin can quietly edit anyone's money (see Admin below), and a trade pop-up when someone sends you an offer.

**Need more time?** On your turn, press **+1 min** next to the countdown (up to twice per turn, or 4 times while you're in debt), handy while negotiating a trade. You can accept trade offers even while in debt.

**Throw things:** under the reactions, pick an egg, tomato, cream pie, snowball, heart or confetti, then pick a player. It flies across the board and splats on their character. Everyone sees it.

**Effects:** coins fly when rent is paid (big rents shake the board), PAYDAY when you pass Start, DOUBLES, BUSTED with prison bars, JACKPOT at Vacation, SOLD at auctions, fireworks for hotels, characters crumbling when bankrupt, confetti rain for the winner, and your board edge glows on your turn.

**Awards:** when the game ends, everyone sees who won Landlord, Most generous tenant, Property hunter, Master builder, Globetrotter, Jailbird, Lucky dice, Deal maker, Best aim and Most splatted.

**Pause:** the host can press **Pause** (next to the room code). Everything freezes, including the turn timer, auctions and bots, until the host presses **Resume**. Chat and reactions still work.

**Voice:** when it's your turn, your computer says "it's your turn, roll the dice!" using its built-in voice (works offline too).

**Board theme:** press **Theme** (next to the room code) to pick Night, Ocean, Forest, Sunset, Candy, Space, Neon or Desert, or use your own picture as the board background. It only changes your own screen and stays on your computer.

Use the **Sound on/off** button next to the room code to mute sounds and the voice.

Anyone who opens the link after the game starts can watch. If someone reloads or closes the tab, they reopen the same link in the same browser and are back in their seat.

### Money drops and counter-offers

- **Throw money:** click the yellow **Throw money** button (under the chat box, or in *My cities*) and pick an amount. The money rolls around the board and anyone else can click it. If only one player catches it within 3 seconds, they keep it. If several catch it, a **money fight** starts with a 5-second countdown: spam the space bar and the most presses wins. Mouse clicks don't count, and holding the key down doesn't count either (on a phone or tablet, which has no space bar, you tap the box instead). If nobody grabs it within 45 seconds, it goes back to the thrower.
- **Counter-offers:** when you get a trade offer, press **Counter-offer** to send back your own version. It replaces their offer. You can also **Change offer** on any offer you sent.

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

## Admin (editing money)

Only the site admin can edit players' money (room hosts can't). Unlock it once per browser by typing `/admin YOUR-CODE` in the game chat (it isn't sent to anyone). **Edit money** then appears next to each player. Type `/admin off` to lock it again.

- **Local network mode:** the code is shown in the black window when the game starts, and saved in `local/admin-key.txt` (change it there if you like).
- **Online (Netlify):** set an environment variable named `ADMIN_KEY` in your Netlify site (Site configuration → Environment variables, scope: Functions) to your code, then redeploy. Without it, nobody can edit money online.

## How it works

- `public/` — the game page (`index.html`), the shared rules (`engine.js`), the avatar art (`avatar.js`) and the fonts.
- `local/server.mjs` — the local network server (same rules, no internet). Started by `start-local.bat` / `start-local.sh`.
- `netlify/functions/game.mts` — the server. It checks every move against the rules and saves the room in Netlify Blobs. It works on every Netlify plan, including free, and needs no setup.

Each browser checks for updates about once a second, or every 4 seconds when the tab is in the background. Every save checks that nobody else saved in between and retries if they did, so moves made at the same moment are never lost.

## Usage note

A game of 10 players for an hour makes roughly 36,000 small requests to the site. That is fine for office games on the free plan; you can see your usage under **Usage & billing** in the Netlify dashboard.
