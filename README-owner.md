# Nettsiden til Momentivo: slik legger du den ut

Mappa `D:\app creation\site-publish` er ferdig. Den er et eget git-lager på grenen `main`, med én commit.

## 1. Lag lageret på GitHub

1. Gå til `https://github.com/new` og logg inn som `revendbarwari16`.
2. I feltet **Repository name**, skriv nøyaktig:

```
momentivo-site
```

3. Velg **Public**. Ikke kryss av for README, .gitignore eller lisens.
4. Trykk **Create repository**.

## 2. Last opp sidene

Åpne PowerShell og lim inn denne ene kommandoen:

```
git -c "safe.directory=D:/app creation/site-publish" -C "D:\app creation\site-publish" push -u https://github.com/revendbarwari16/momentivo-site.git main
```

## 3. Slå på GitHub Pages

1. Gå til `https://github.com/revendbarwari16/momentivo-site/settings/pages`.
2. Under **Source**, velg **Deploy from a branch**.
3. Under **Branch**, velg `main` og `/ (root)`. Trykk **Save**.
4. Vent 1–2 minutter. Åpne:

```
https://revendbarwari16.github.io/momentivo-site/privacy.html
```

Du skal se den ferdige personvernsiden.
