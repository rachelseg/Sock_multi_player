# Sock Rescue

Open `index.html` in a browser with WebGL, or serve the folder (`npx serve .`). No build step.

## Game code

- `runner.js`: avatar body, hair, face, the first 43 items, clothing shop.
- `accessories.js`, `clothes.js`: the hand-made accessories and outfits, plus the leg options (two legs, one leg, coral peg legs).
- `boutique.js`: fills every shop category to 100 items. Prints, animals, emblems and item families are functions; each item is one line in a `stock(...)` list.
- `pictures.js`: draws the shop pictures the first time an item scrolls into view.
- `course.js`: the 500 platforms (`LAST`), section types, obstacle looks and sky colors. Only platforms near the player are drawn.
- `bots.js`: computer players: names, outfits, speed and skill are in `botCast` and `makeBot`.
- `crash.js`: the smashable things in the party field and what the car does to them.
- `rides.js`: the car and carpet models, passengers, driving and flying through the course, and the portal.
- `chat.js`: everything the bots say. Add lines to any list.
- `town.js`: the neighborhood: streets, houses for sale and their prices, shops, parks, walls you can't walk through.
- `life.js`: ages, goals, jobs, pets, furniture, decorating, the map and the photo album. `stages`, `careers` and `packs` are lists you can add to.
- `people.js`: the families who adopt you, classmates, friendship, dates and weddings (from age 20). `families` and `classmates` are lists you can edit.
- `townsfolk.js`: workers and everyday townspeople, their walks, and the shop where you buy your car, carpet and sword.
- `voices.js`: what you can say at each age (Goo, Hewwo, Hi…) and what people answer.
- `care.js`: parents carrying, feeding, bathing, tucking in, reading and playing, from baby to age 12.
- `outings.js`: little ones stay home unless the family takes them out; restaurant, grocery store, soccer game.
- `scenes.js`: the acted-out scenes: driving through town, birthdays, meals, sleeping, dates, jobs and playing together.
- `homelife.js`: what families do all day, and choices grown-ups make for a baby.
- `friends.js`: the phone, rides home, the welcome after school, hangouts and sleepovers.
- `worry.js`: the family worries when nobody told them where you are.
- `interact.js`: people who walk over and invite you, what everybody answers to "What are you doing?", and doing it together.
- `typing.js`: type what you want to say, how people answer, and crying for help as a baby. `answersTo` is a list you can add to.
- `kids.js`: adopting your own baby from age 20, and taking care of them as they grow.
- `listen.js`: sends what you type to Claude when the page runs on claude.ai, so people answer what you really said. The downloaded copy uses the word list in `typing.js`.
- `kids.js`: your own children. The Pick up button (G) works anywhere; far from home, your partner or Miss Poppy brings the baby to you.
- `nursery.js`: the baby corner. Walk to the crib, bottles, bath, changing table, rocking chair or play mat and tap the action.
- `carrier.js`: the harness that holds one little one on your chest and one on your back.
- `stroller.js`: a stroller with one, two or three seats.
- `arrange.js`: move and turn your furniture; scenes follow each piece. Also finds a walking path around furniture.
- `sitter.js`: daycare, babysitters, and letting kids out of the stroller.
- `farewell.js`: the gentle goodbye at 96, and starting a new life.
- `land.js`: the portal and the Land of Lost Socks.
- `siblings.js`: asking your family to adopt another kid, and playing with your brothers and sisters.
- `body.js`: how your body works in your life: deaf and signing, one leg with crutches or a wheelchair, or a wheelchair.
- `accounts.js`: players on one device (top right). Each player has their own name, picture and saved game.
- `bonus.js`: little hidden socks to collect, vanishing stairs and the rainbow glass bridge in the obby.
- `tower.js`: Billionaire Tower, a tycoon behind a portal. Ten plates to claim; everything is inside your tower (droppers on every floor, belt, Sock Bank, a money machine and a power-up station per floor, stairs, endless floors), a laser door, robbers, turrets, gear, paint, leaderboard, daily spin, secret codes, the Lint King boss every 5 minutes and the Vault of 10 Doors for keys.
- `fallapart.js`: in the obby you fall apart into pieces when you lose.
- `net.js`: playing with a friend with a room code. Uses `peerjs.min.js` (PeerJS, MIT license) to connect two games.
- `sound.js`: the crying sound, made by code while somebody cries. It is the only sound in the game.
- `look.js`: drag to look around, zoom, and seeing through your own eyes.
- `fashion.js`: Style City, the themed fashion show with judges. You can walk the runway or sit at the desk and give stars.
- `carseat.js`: buckles little ones into car seats before a drive.
- `swim.js`: solid furniture, swimming, and rescues for little ones.
- `obby.js`: physics, camera, hazards, checkpoints, boss, party field.
- `three.js`: Three.js 0.160.0, unchanged.
- `original/`: untouched copies of the supplied `runner.js` and `obby.js`, for reference.

## Reconstructed files, not original

- `index.html`: page structure. Element ids are dictated by the original scripts; layout and some labels are not original.
- `style.css`: all styling of menus, buttons and on-screen controls.
- `main.js`: sock artwork, sock colors, pattern and face names, the `ink` color, coin display.

To restore the original look, replace these three with the original page (and any files it links to).
Scripts must load in this order: accounts, three, main, runner, accessories, clothes, boutique, pictures, course, bots, crash, rides, chat, town, life, people, townsfolk, voices, care, outings, scenes, homelife, friends, worry, interact, typing, kids, carrier, stroller, nursery, carseat, arrange, sitter, farewell, siblings, land, fashion, listen, swim, body, obby, look, fallapart, bonus, sound, peerjs.min, net.

## Saved progress (localStorage)

`obbySave` (checkpoint, collected coins), `sockcoins`, `sockStyle`, `runnerItems`, `sockBots`, `sockLife`.
Browsers store these per site address, so progress does not follow the files to a new address.
