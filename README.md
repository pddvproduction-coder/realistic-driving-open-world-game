# Realistic Driving Open World Game

Ye Pankaj ka 3D open world multiplayer driving game hai. Isme city ki sadkein, buildings, ped, street lights, traffic cars, checkpoint, minimap, speedometer, nitro, horn aur dusre players ki car naam ke saath live dikhti hai.

## Computer par chalane ke steps

1. Is folder ko computer par download karo.
2. Folder ke andar terminal kholo.
3. Pehli baar ye command chalao:

```bash
npm install
```

4. Phir game server chalao:

```bash
npm start
```

5. Browser me ye link kholo:

```text
http://localhost:3000
```

6. Apna naam likho, car ka colour chuno, quality chuno aur **Game Shuru Karo** dabao.

## Phone par khelna

Phone aur computer ek hi Wi-Fi par hone chahiye. Computer ka local IP pata karke phone ke browser me aisa link kholo:

```text
http://COMPUTER-KA-IP:3000
```

Dost bhi wahi link kholega to uski car naam ke saath live dikhegi.

## Controls

- Phone: steering wheel ghumao, **RACE** dabao, **BRAKE** dabao.
- Computer: `W A S D` ya arrow keys.
- `Shift` ya **NITRO** button: tez speed.
- `Space`: brake.
- `H` ya **HORN** button: horn.
- `C` ya **Camera** button: chase camera, cockpit camera aur top camera badlo.

## Graphics quality

- **Smooth**: kamzor phone ke liye, tez chalega.
- **High**: achhi graphics aur smooth speed.
- **Ultra**: sabse zyada realistic light, shadow aur safai. Tez phone ya computer par best chalega.

## GitHub Pages par note

GitHub Pages par sirf `index.html` wali single-player driving chal sakti hai. Multiplayer ke liye `server.js` ko kisi Node.js server par chalana padega, kyunki dusre players ki live position server bhejta hai.
