# Suryakant Panday Portfolio

## Run
1. Install Node.js.
2. In this folder run: `npm install`
3. Set SMTP variables from `.env.example` in your hosting/server environment.
4. Run: `npm start`
5. Open: `http://localhost:3000`

## Contact backend
Every submitted message is saved in `messages.json`. If SMTP variables are configured, the backend also sends the message to `ADMIN_EMAIL`.

Never put SMTP credentials in `index.html`.
