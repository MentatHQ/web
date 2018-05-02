import 'babel-polyfill';
import Koa from 'koa';
import serve from 'koa-static';
import enforceHttps from 'koa-sslify';
import { logger } from './utils/logger';
import bodyParser from 'koa-body';
import { renderPage } from './utils/render';
import Mailchimp from 'mailchimp-api-v3';

const app = new Koa();
const mailchimp = new Mailchimp('4c5c60322410f4f208d6bd9fbe082ad6-us18');
app.use(serve('./static', { gzip: process.env.ENV !== 'local' }));
app.use(bodyParser({ multipart: true }));
app.use(logger());

if (process.env.ENV !== 'local') {
  app.use(enforceHttps({
    trustProtoHeader: true
  }));
}

app.use(async (ctx, next) => {
  if (ctx.request.url === '/subscribe' && ctx.request.body.email) {
    try {
      const res = await mailchimp.post('/lists/e5bd622ff3/members', {
        email_address : ctx.request.body.email,
        status : 'subscribed'
      });
      console.log(res);
      ctx.body = 'subscribed';
      ctx.set('Content-Type', 'application/json');
    } catch (e) {
      console.log('Error:', e);
      ctx.status = e.message.match(/already a list member/) ? 409 : 400;
      ctx.body = `Failed to subscribe: ${e.message}`;
    }
  } else {
    const start = Date.now();
    const { html, status } = await renderPage(ctx);
    ctx.status = status;
    ctx.body = `${html} <!-- ${Date.now() - start}ms to render using koa -->`;
  }
  next();
});

app.listen(process.env.PORT || 3000);

console.log('Starting mentat on port:', process.env.PORT || 3000)
