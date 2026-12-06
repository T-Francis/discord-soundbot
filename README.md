# Discord-soundbot

This project is a stole & hack from original [markokajzer/discord-soundbot](https://github.com/markokajzer/discord-soundbot)  

Every credits and interest must go there.

I just repacked it for personal convenience: the bot's code is in `app/`, its Docker packaging at the root.

## Data folder
The bot works in its current folder, mounted as `/data` (`./storages` by default, `STORAGES_VOLUME` in `.env` to change it; `./runtime`, mounted as `/runtime`, is for files the bot recreates by itself):
- `config/config.json`, from `app/config/config.example.json`: `clientId` and `token` come from the [Discord developer portal](https://discord.com/developers/applications), in your application: Application ID (General Information), and Bot > Reset Token (shown once, revokes the previous one). The other settings change with the bot's `config` command, which writes them there.
- `sounds/`: must exist, even empty (`app/sounds/` has two to start with).
- `db.json`: created by the bot (play counts, tags, entrances and exits, ignored users).

It must be writable by `APP_UID`:`APP_GID` (1000 by default).

## Development
`.env` from `.env.example`, with `DEV_GUILD_ID` set to a test server; then `docker compose up --build`.
The development bot only plays on that server, a production with the same `DEV_GUILD_ID` everywhere else: both run at the same time with one token. Changes in `app/src` rebuild and restart it.

## Production
`compose.yaml` is the common base; a production adds its own overlay (`compose.prod.yaml.example`) and runs `docker compose -f compose.yaml -f compose.prod.yaml up -d --build`. The image is only built if the TypeScript compiles and the tests pass. The bot logs `Ready! Logged in as …` once connected.
