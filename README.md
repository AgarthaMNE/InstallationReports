# IBT Dnevnik rada

Jedna aplikacija za sve zaposlene IBT d.o.o.: radni nalozi, računi, planovi rada, nedjeljni izvještaji i obaveze uprave. Svako se prijavljuje svojim imenom i ličnom lozinkom.

- **Android:** APK se pravi automatski (GitHub Actions → Releases).
- **iPhone i računar:** web verzija na GitHub Pages, koja se dodaje na početni ekran.

## Šta je u repozitorijumu

| Fajl | Čemu služi |
|---|---|
| `index.html` | cijela aplikacija |
| `ikona.png` | ikona aplikacije (1024×1024) – zamijeni je i sve ikone se same naprave |
| `manifest.webmanifest`, `sw.js` | da web verzija radi kao aplikacija i bez interneta |
| `inzenjeri.html`, `menadzment.html` | preusmjeravaju stare linkove na novu aplikaciju |
| `.github/workflows/apk.yml` | pravi Android APK pri svakoj izmjeni |
| `.github/workflows/web.yml` | objavljuje web verziju (iPhone) pri svakoj izmjeni |

Tajne (ključ za potpis APK-a, lozinke) **nisu** u repozitorijumu – one su samo u posebnom folderu TAJNE, kod uprave.

## Postavljanje (jednom)

1. Na github.com: **New repository** → ime npr. `ibt-dnevnik` → **Create repository**.
2. **uploading an existing file** → prevuci SVE iz foldera repozitorijuma (i folder `.github`) → **Commit changes**.
3. **Settings → Secrets and variables → Actions → New repository secret** – upiši 3 tajne iz fajla `GitHub-Secrets-UPUTSTVO.txt` (folder TAJNE).
4. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Server za objekte i arhivu izvještaja na Google Drive-u: uputstvo je u folderu **3 - SERVER** (`UPUTSTVO-server.txt`). Adresu servera upiši kao varijablu `SERVER_URL` (Settings → Secrets and variables → Actions → Variables).
6. **Actions** → otvori „Napravi Android APK“ → **Run workflow** (i „Objavi web aplikaciju“ → **Run workflow**).
7. Za par minuta: APK je u **Releases** (desno na početnoj strani repozitorijuma), a web adresa je `https://<korisnik>.github.io/ibt-dnevnik/`.

## Instalacija na telefonima

**Android:** otvori Releases na telefonu (ili pošalji `IBT-Dnevnik.apk` u WhatsApp) → instaliraj → dozvoli „instalacija iz nepoznatih izvora“ → dozvoli kameru.
Da linkovi za plan rada i obaveze otvaraju aplikaciju: Podešavanja → Aplikacije → IBT Dnevnik → Otvori podrazumijevano → Dodaj link → označi adresu.

**iPhone:** u Safariju otvori web adresu → dugme Dijeli (□↑) → **Dodaj na početni ekran** → Dodaj.

## Izmjene kasnije

- Nova verzija aplikacije: zamijeni `index.html` (Add file → Upload files) → za par minuta je novi APK u Releases, a web verzija se sama osvježi.
- Nova ikona: zamijeni `ikona.png` (kvadrat 1024×1024 px, bitni dio slike u sredini – Android ikonu može iseći u krug).
- Boja oko Android ikone: `IKONA_POZADINA` u `.github/workflows/apk.yml`.

© 2026 – Sva prava zadržava autor. Korisnik licence: IBT d.o.o. Kopiranje i upotreba bez pisane saglasnosti autora nisu dozvoljeni.
