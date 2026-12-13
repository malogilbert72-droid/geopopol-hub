# 🌍 Géopolitique & Politique — site personnel

Site privé de veille géopolitique : lexique, fiches pays, concepts de diplomatie, chronologie et sources classées — en français et en anglais.

## Publier le site (GitHub Pages)

1. Ouvrez ce dépôt sur github.com
2. **Settings** → **Pages** (menu de gauche)
3. Dans **Build and deployment** : Source = **Deploy from a branch**
4. Branche : **main** / dossier : **/ (root)** → **Save**
5. Attendez 1-2 minutes : le site sera en ligne à l'adresse `https://<pseudo>.github.io/geopopol-hub/`

## 🔒 Code secret

- Code par défaut : défini avec l'assistant (hash SHA-256 salé dans `js/config.js`).
- Pour le changer : demandez à l'assistant de générer un nouveau `CODE_HASH` et remplacez-le dans `js/config.js`.
- La session reste déverrouillée 24 h (variable `SESSION_HOURS`).

## ⚠️ Limites de confidentialité

Site 100 % statique : le code secret bloque l'accès occasionnel (écran de verrouillage côté navigateur), mais le contenu est présent dans les fichiers servis. Pour une protection réelle, placez **Cloudflare Access** (gratuit, jusqu'à 50 utilisateurs) devant le site.

## Structure

```
index.html          — page unique (SPA) avec onglets
css/style.css       — styles (thème sombre/clair)
js/config.js        — configuration du code secret
js/i18n.js          — traductions de l'interface FR/EN
js/app.js           — moteur (verrou, navigation, recherche, langue)
data/data-*.js      — contenu bilingue (lexique, pays, diplomatie, sources)
```

## Mettre à jour le contenu

Modifiez les fichiers dans `data/` (tout est bilingue `{fr, en}`), puis poussez sur `main` : GitHub Pages se met à jour automatiquement.
