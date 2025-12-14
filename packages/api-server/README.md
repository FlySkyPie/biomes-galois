# API Server

## Project setup

```bash
$ pnpm install
$ cp .env.example .env
```

Clone assets in some where:
```shell
$ git clone https://github.com/FlySkyPie/biomes-assets
```

Using the asset path as `GALOIS_ASSET_PATH` in `.env`.

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

Open http://localhost:3000/docs to check OpenAPI (Swagger page).
