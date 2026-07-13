# Contact API

This backend sends the Angular contact form through SMTP without PHP.

1. Copy `backend/contact.env.example` to `backend/contact.env`.
2. Fill in the SMTP values from the mailbox or email provider.
3. Start the API:

```powershell
npm run start:backend
```

4. Start Angular in another terminal:

```powershell
npm start
```

Angular posts to `/api/contact`. During local development, `proxy.conf.json` forwards `/api` to `http://127.0.0.1:3001`.

For production, deploy this Node service behind the same domain as the Angular app, or configure the web server to proxy `/api/contact` to the Node process.
