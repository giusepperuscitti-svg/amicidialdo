# amicidialdo.it

Sito statico (Astro) con le news gestite da un pannello web (Sveltia CMS), ospitato su Cloudflare Pages.

## Sviluppo locale
```
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Messa online (ordine consigliato)
1. **Email dell'associazione**: crea una casella dedicata (es. amicidialdo.associazione@gmail.com). Tutti gli account che seguono vanno aperti con questa casella.
2. **Dominio**: registra amicidialdo.it su OVHcloud con il codice fiscale dell'associazione, categoria "Enti no-profit". Attiva il rinnovo automatico.
3. **GitHub**: crea un account o un'organizzazione dell'associazione, poi un repository `amicidialdo` (anche privato). Carica questo progetto.
4. **Cloudflare**: crea l'account, aggiungi il dominio e su OVH sostituisci i nameserver con quelli che ti indica Cloudflare.
5. **Cloudflare Pages**: collega il repository. Build command `npm run build`, output directory `dist`. Poi aggiungi il dominio personalizzato amicidialdo.it (e www).
6. **Login del pannello**: pubblica il Worker `sveltia-cms-auth` (github.com/sveltia/sveltia-cms-auth) seguendo il suo README. Crea su GitHub una OAuth App con callback URL `https://<worker>.workers.dev/callback`. Inserisci l'URL del Worker in `public/admin/config.yml` (`base_url`) insieme al nome del repository (`repo`).
7. **Email in entrata**: Cloudflare → Email Routing → info@amicidialdo.it inoltrata alla casella dell'associazione.
8. **Redattori**: ognuno apre un account GitHub gratuito e va aggiunto al repository come collaboratore. Pubblicano da https://amicidialdo.it/admin

## Dove si modifica cosa
- Pagine fisse: `src/pages/*.astro`, modificabili solo da chi ha accesso al codice.
- News: `src/content/news/*.md`, scritte dal pannello.
- Colori: `src/styles/global.css`. Il rosso del logo è #7b1520.
- Logo: `public/logo.png`. **Sostituiscilo con il file originale ad alta risoluzione** (SVG o PNG trasparente): quello attuale è ritagliato da uno screenshot.

## Prima di andare online
- Completare i segnaposto tra [parentesi quadre]: sede, codice fiscale, testi, direttivo, IBAN.
- Far rivedere l'informativa privacy (`src/pages/privacy.astro`).
