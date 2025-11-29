
# Creative Portfolio (Single Port 4001)

- Backend: Express (serves static frontend + `/api/contact`)
- Frontend: Pure HTML/CSS/JS (Dark/Light toggle, animations, responsive)
- Port: **4001** by default (change via `PORT` env if needed)

## Run
```bash
npm i
npm start
# open http://localhost:4001
```

## API
- `POST /api/contact` JSON body:
```json
{ "name": "Jimi", "email": "jimi@example.com", "message": "Salom!" }
```
Returns `{ ok: true, data: {...} }` and stores it in memory (demo).

## Deploy
Use PM2:
```bash
pm2 start server.js --name "portfolio-4001"
pm2 save
pm2 startup
```

Put behind nginx (optional) and attach domain.
