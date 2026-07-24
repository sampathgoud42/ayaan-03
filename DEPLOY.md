# Deploying Ayaan's Hero Coloring Studio

**Live at: https://ayaan-03.netlify.app**

- Netlify account: ssampathwrites@gmail.com — team **Kids web**
- Site: **ayaan-03** (`3b444fae-5032-44ed-ad1f-0466d407419f`)
- Admin: https://app.netlify.com/projects/ayaan-03

## Redeploy after changes

```powershell
cd D:\_projects\ayaan-03
npm run build
netlify deploy --prod --no-build --dir dist
```

## Local dev

```powershell
cd D:\_projects\ayaan-03
npm run dev          # http://localhost:5188 (LAN: http://<pc-ip>:5188 for iPhone testing)
```

`?noanim` query param renders the app with all animations settled (used for
automated visual testing).

## Note on accounts

The Netlify CLI on this machine is now logged into **ssampathwrites** (Kids
web). The previous account (sumasamfamily / 38 Trades — hosts
38trades-fable5, ayaypotters) hit a credit limit blocking new deploys; its
empty `ayaan-03` site was deleted to free the name. To deploy old-account
sites again: `netlify logout; netlify login` with sumasamfamily@gmail.com.
