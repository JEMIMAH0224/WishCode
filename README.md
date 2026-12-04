# WishCode — Site vitrine

Site vitrine de **WishCode**, agence web et communication basée à La Rochelle.
Projet réalisé en équipe dans le cadre de la LP MIAW (Université de La Rochelle, 2026-2027).

**Site en ligne :** https://agence-wishcode.lpmiaw.univ-lr.fr/

---

## Sommaire

- [Aperçu](#aperçu)
- [Technologies](#technologies)
- [Prérequis](#prérequis)
- [Installation en local](#installation-en-local)
- [Configuration du formulaire de contact](#configuration-du-formulaire-de-contact)
- [Arborescence](#arborescence)
- [Fonctionnement](#fonctionnement)
- [Qualité du code](#qualité-du-code)
- [Intégration et déploiement continus (GitLab CI/CD)](#intégration-et-déploiement-continus-gitlab-cicd)
- [Hébergement Apache](#hébergement-apache)
- [Workflow Git](#workflow-git)
- [Équipe](#équipe)

---

## Aperçu

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Bannière, concept, services, clientèle cible, projets |
| Services | `services.html` | Développement web, référencement, accompagnement, technologies, méthode, devis |
| Projets | `projets.html` | Réalisations filtrables par catégorie + démo interactive |
| À propos | `a-propos.html` | Histoire, valeurs, fondateurs, façon de travailler |
| Contact | `contact.php` | Formulaire de contact (envoi par e-mail) et coordonnées |
| Mentions légales | `mentions-legales.html` | |
| Politique de confidentialité | `politique-confidentialite.html` | |
| CGV | `cgv.html` | Présentation et cadre de travail |
| 404 | `404.html` | Page d'erreur personnalisée |

Fonctionnalités transverses :

- **Thème clair / sombre** sur toutes les pages, mémorisé dans le navigateur et basé par défaut sur la préférence du système.
- **Responsive** : une feuille de style `_responsive.css` par page.
- **SEO** : `sitemap.xml`, `robots.txt`, balises meta, canonical et Open Graph, images en WebP.

## Technologies

| Domaine | Outils |
|---|---|
| Front-end | HTML5, CSS3 (méthodologie BEM), JavaScript vanilla (ES2021) |
| Back-end | PHP 8 (formulaire de contact uniquement) |
| Envoi d'e-mails | [PHPMailer](https://github.com/PHPMailer/PHPMailer) via SMTP Gmail |
| Dépendances | npm (outils de dev), Composer (PHP) |
| Qualité | ESLint (config `airbnb-base`), PHPStan (niveau 5) |
| CI/CD | GitLab CI/CD (runner `pagelab`), déploiement par rsync/SSH |
| Serveur | Apache (`.htaccess`) |

## Prérequis

- **PHP** ≥ 7.4 (requis par PHPStan ; la CI utilise PHP 8.5)
- **Composer** 2
- **Node.js** + **npm** (la CI utilise Node 26). Uniquement pour le linting.
- **Git**

## Installation en local

```bash
# 1. Cloner le dépôt
git clone git@gitlab.univ-lr.fr:lpmiaw-2026-2027/wishcode/wishcode-website.git
cd wishcode-website

# 2. Installer les dépendances
composer install      # PHPMailer + PHPStan
npm install           # ESLint

# 3. Créer le fichier de configuration SMTP (voir section suivante)
cp config/config.example.php config/config.php

# 4. Lancer le serveur de développement
npm start
```

Le site est alors disponible sur **http://localhost:8000**.

> ⚠️ N'ouvrez pas les fichiers `.html` directement dans le navigateur (`file://`) : le header et le footer sont chargés avec `fetch()` et ne s'afficheront pas. Passez toujours par un serveur (`npm start`, ou `php -S localhost:8000 -t public`).

## Configuration du formulaire de contact

Le formulaire (`public/contact.php`) envoie les demandes par e-mail via PHPMailer.
Les identifiants SMTP sont lus dans `config/config.php` :

```php
<?php
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USER', 'adresse@gmail.com');
define('SMTP_PASS', 'mot-de-passe-d-application');
```

- Avec Gmail, utilisez un [mot de passe d'application](https://myaccount.google.com/apppasswords) (validation en deux étapes requise), jamais le mot de passe du compte.
- `config/config.php` est ignoré par Git (`.gitignore`). **Ne le committez jamais** et ne le partagez pas dans une archive.
- Seul `config/config.example.php` (valeurs fictives) est versionné.

Les e-mails sont envoyés **à** l'adresse `SMTP_USER`, avec l'adresse du visiteur en `Reply-To`.

## Arborescence

```
wishcode-website/
├── public/                       # Racine web (seul dossier exposé)
│   ├── index.html                # Accueil
│   ├── services.html
│   ├── projets.html
│   ├── a-propos.html
│   ├── contact.php               # Formulaire + traitement PHP
│   ├── mentions-legales.html
│   ├── politique-confidentialite.html
│   ├── cgv.html
│   ├── 404.html
│   ├── sitemap.xml
│   ├── robots.txt
│   ├── .htaccess                 # 404, cache, compression, en-têtes de sécurité
│   ├── components/
│   │   ├── header.html           # Header partagé
│   │   └── footer.html           # Footer partagé
│   ├── demo/                     # Démo interactive affichée sur la page Projets
│   └── assets/
│       ├── css/
│       │   ├── reset.css
│       │   ├── bases.css         # Variables, typographie, styles globaux
│       │   ├── components/       # header.css, footer.css
│       │   └── pages/            # <page>.css + <page>_responsive.css
│       ├── js/
│       │   ├── components/       # header.js, footer.js, theme.js, scroll-top.js
│       │   └── pages/            # contact.js (validation), project.js (filtres)
│       └── images/               # a-propos, favicon, icons, index, logos, projets
├── config/
│   ├── config.example.php        # Modèle de configuration SMTP
│   └── config.php                # Configuration réelle (non versionnée)
├── vendor/                       # Dépendances Composer (non versionnées)
├── .htaccess                     # Redirige vers public/ si l'hébergeur l'impose
├── .gitlab-ci.yml
├── .eslintrc.json
├── phpstan.neon
├── composer.json
└── package.json
```

## Fonctionnement

### Header et footer partagés

Chaque page contient des balises vides `<header class="site-header">` et `<footer class="site-footer">`.
`header.js` et `footer.js` récupèrent `components/header.html` et `components/footer.html` avec `fetch()` puis les injectent dans la page.
`header.js` gère aussi le lien actif du menu, le menu burger et le bouton de thème.

Pour modifier la navigation ou le footer, il suffit d'éditer **un seul fichier** dans `public/components/`.

### Thème sombre

`theme.js` est chargé **sans `defer`** dans le `<head>` pour appliquer la classe `dark` au plus tôt et éviter un flash blanc.
Le choix de l'utilisateur est stocké dans `localStorage` (clé `theme`). Sinon, la préférence du système (`prefers-color-scheme`) s'applique.

### Formulaire de contact

1. **Côté client** : `assets/js/pages/contact.js` valide les champs (champs obligatoires, format e-mail, téléphone français, consentement) et affiche des messages d'erreur personnalisés.
2. **Côté serveur** : `contact.php` revérifie les données (champs requis, `trim`, `FILTER_VALIDATE_EMAIL`), car la validation JS peut être contournée.
3. L'e-mail est envoyé via PHPMailer (STARTTLS, port 587). En cas d'échec, l'erreur est écrite dans le log PHP et un message s'affiche au visiteur.

### Filtres des projets

`assets/js/pages/project.js` filtre les fiches projet (`.project-details`) selon l'attribut `data-category` du bouton cliqué (`data-filter`). Il alterne aussi la mise en page des fiches visibles.

## Qualité du code

```bash
npm run lint              # ESLint sur tout le projet
npm run lint:fix          # Correction automatique
vendor/bin/phpstan analyse  # Analyse statique PHP (niveau 5, voir phpstan.neon)
```

Conventions :

- **CSS** : nommage BEM (`bloc__element--modificateur`), un fichier par page + un fichier responsive.
- **JS** : style Airbnb (`airbnb-base`), pas de framework.

## Intégration et déploiement continus (GitLab CI/CD)

Le pipeline (`.gitlab-ci.yml`) tourne sur le runner `pagelab` et comporte 5 étapes :

| Étape | Job(s) | Rôle |
|---|---|---|
| `build` | `build:node`, `build:php` | `npm ci` et `composer install` (avec cache) |
| `test` | `eslint`, `phpstan` | Linting JS et analyse statique PHP |
| `package` | `package` | `composer install --no-dev`, puis archive `wishcode.tar.gz` sans les fichiers de dev |
| `validate` | `validate` | Vérifie l'archive : syntaxe PHP, PHPMailer présent, PHPStan absent, pas de `.env` / `.git` / `node_modules` |
| `deploy` | `deploy` | Envoie l'archive sur le serveur via `rsync` + SSH (**branche `develop` uniquement**) |

### Variables CI/CD à définir

Dans GitLab, *Settings → CI/CD → Variables* (cochez *Masked* pour les secrets) :

| Variable | Description |
|---|---|
| `DEPLOY_HOST` | Hôte du serveur de production |
| `DEPLOY_USER` | Utilisateur SSH |
| `DEPLOY_PATH` | Dossier de destination sur le serveur |
| `SSH_PRIVATE_KEY` | Clé privée SSH (ed25519) autorisée sur le serveur |
| `SSH_PORT` | Port SSH (facultatif, `22` par défaut) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Identifiants SMTP utilisés par le job `phpstan` |

> `config/config.php` n'est pas versionné et ne fait donc pas partie de l'archive déployée : il doit être créé une fois sur le serveur.

## Hébergement Apache

- **Recommandé** : faire pointer la racine du site (*DocumentRoot*) sur le dossier `public/`. `config/` et `vendor/` restent ainsi inaccessibles depuis le navigateur.
- **Si l'hébergeur ne le permet pas** : envoyer tout le projet. Le `.htaccess` à la racine redirige alors toutes les requêtes vers `public/`.

`public/.htaccess` configure :

- la page 404 personnalisée ;
- le blocage des fichiers cachés et du listing des dossiers ;
- la compression (`mod_deflate`) et le cache navigateur (`mod_expires`) ;
- des en-têtes de sécurité (`nosniff`, `SAMEORIGIN`, `Referrer-Policy`) ;
- une redirection HTTPS, **commentée** : à activer une fois le certificat SSL en place.

## Workflow Git

- Branche principale de travail : **`develop`** (déployée automatiquement).
- Une branche par ticket, nommée `<numéro>-<description>`, par exemple `95-header-sticky` ou `112-about-images`.
- Fusion dans `develop` via **merge request** GitLab.

## Équipe

| Membre |
|---|
| Jemimah Kizito Namubiru |
| Ethan Braem |
| Cristiano Henrique Gaspar |

---

© 2026 WishCode — La Rochelle