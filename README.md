## Description

## Project setup

```bash
$ git clone https://github.com/yevhenii-sulim/repeat-nest.git
$ cd repeat-nest
$ npm i -g @nestjs/cli
$ npm install

```

## Compile and run the project

```bash
# development
create .env

then fill in it

POSTGRES_DB=mydb
POSTGRES_USER=myUser
POSTGRES_PASSWORD=myPass
POSTGRES_PORT=5432

you have to have docker (set up if there is no)
(linux)
$ npm run docker:build
$ npm run docker:start
$ npm run prisma:gen
$ npm run prisma:migration -- ${name}
$ npm start


# watch mode
$ npm start

# production mode
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

## Resources

```dockerDb

$ sudo docker exec -it db-news psql -U myuser -d mydb
DATABASE_URL=postgresql://myuser:mypassword@localhost:5432/mydb
container_name: db-news
```

## Support

## Stay in touch

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

Render (логіка)

Web Service (API):
Start Command: npm run start:prod

Background Worker (якщо хочеш BullMQ):
Start Command: npm run worker:prod

Render Cron Job (по розкладу):
Command: npm run cron:ukr / npm run cron:world

curl -X POST "https://news-api-l1u1.onrender.com/internal/cron/ukr/enqueue" \ -H "x-cron-token: jklibkghj645+6486nu" -- виклик крон в баш
