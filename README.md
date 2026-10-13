# Portfolio — Guillaume Pitis

Portfolio personnel d'un développeur full-stack : présentation, CV et mini-projets.

**En ligne :** https://mammspaghetti.github.io/my-digital-portfolio/

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · framer-motion · i18next (fr / en / it) · react-leaflet

## Pages

| Route      | Contenu                                                                  |
| ---------- | ------------------------------------------------------------------------ |
| `#/`       | Accueil — présentation et liens                                           |
| `#/cv`     | Parcours, formations et compétences (contenu porté par les fichiers i18n) |
| `#/projets`| Mini-projets (alimenté par `src/data/avaibleProjects.json`)               |
| `#/map`    | Carte interactive des pays, alimentée par l'API SpaghettiCountries        |

Le site utilise `HashRouter` : GitHub Pages ne sait pas réécrire les URL d'une SPA.

## Développement

```sh
npm install
npm run dev     # serveur de dev sur http://localhost:8080/my-digital-portfolio/
npm run build   # build de production dans dist/
npm run lint
npm run test
```

## Déploiement

```sh
npm run deploy  # build puis publication de dist/ sur la branche gh-pages
```

## Projets liés

- [SpaghettiCountries](https://github.com/Mammspaghetti/SpaghettiCountries) — l'API NestJS qui alimente la page carte
- [Eurovision](https://github.com/Mammspaghetti/Eurovision) — site de vote (Flask / React)
- [GPSoundSystem](https://github.com/Mammspaghetti/GPSoundSystem) — lecteur audio Java Swing
- [MyShop](https://github.com/Mammspaghetti/MyShop) — e-commerce Spring Boot

---

Projet initialement généré avec [Lovable](https://lovable.dev/), puis repris à la main.
