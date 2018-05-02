# Mentat
## Decentralized human intelligence as a Service.

### Production build

- `npm run dist`
- `npm run deploy` (assumes your code lives in ~/Code/mentat/ and that you have a mentat ssh host configured)
- `ssh mentat` `pm2 restart mentat`


### Development

In multiple terminal tabs run:

- `npm start` (compiles frontend app)
- `npm run build-watch` (compiles es7 code to node code for the server)
- `npm run dev` (starts server side rendering on port 3000 - assumes you have nodemon `npm i -g nodemon`)
