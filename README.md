# Illiko Design — Site vitrine premium

Site one-page "creative agency" pour **Illiko Design** : logos, plaques, branding, flyers & créations sur mesure.

## 🚀 Mise en ligne rapide

Aucune dépendance, aucun build. Ouvrez simplement `index.html` dans un navigateur ou déployez le dossier sur un hébergeur statique (GitHub Pages, Netlify, Vercel, etc.).

```
illiko-design/
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/main.js
└── README.md
```

---

## ⚙️ Configuration (2 minutes)

### 1. Numéro WhatsApp

Ouvrez `assets/js/main.js` et remplacez **`VOTRE_NUMERO`** par votre numéro au format international **sans le `+`** :

```js
// assets/js/main.js
const CONFIG = {
  whatsappNumber: '224612345678',  // ← votre numéro ici (ex : Guinée)
  email: 'contact@illikodesign.com',
};
```

Les liens WhatsApp dans le bouton flottant, la section Contact et le footer se mettront à jour automatiquement.

### 2. Adresse e-mail

Dans le même bloc `CONFIG`, remplacez l'email :

```js
email: 'votre@email.com',
```

Le formulaire de contact utilisera cet email comme destinataire via un lien `mailto:` (fallback universel, aucun serveur requis).

### 3. Liens directs dans le HTML *(optionnel)*

Si vous souhaitez aussi mettre à jour les attributs `href` directement dans `index.html` :

- Recherchez `VOTRE_NUMERO` et remplacez par votre numéro.
- Recherchez `contact@illikodesign.com` et remplacez par votre email.

---

## 🎨 Personnalisation

### Palette de couleurs (`assets/css/styles.css`)

```css
:root {
  --c-red:        #b91c1c;  /* rouge foncé   */
  --c-orange:     #c2410c;  /* orange foncé  */
  --c-orange-mid: #ea580c;  /* orange moyen  */
}
```

### Contenu

- **Hero** : modifiez le titre et sous-titre dans `index.html` (`<section class="hero">`).
- **Services** : ajoutez / supprimez des `<article class="service-card">`.
- **Portfolio** : remplacez les mockups CSS par de vraies images.
- **Témoignages** : modifiez le contenu des `<article class="testimonial-card">`.

### Images portfolio

Pour utiliser de vraies images, remplacez le `div.portfolio__item-visual` par :

```html
<div class="portfolio__item-visual" style="background: #111;">
  <img src="assets/images/projet-1.jpg" alt="Nom du projet"
       style="width:100%;height:100%;object-fit:cover;" />
</div>
```

---

## 📱 Fonctionnalités

| Fonctionnalité | Détail |
|---|---|
| Responsive mobile-first | ✅ breakpoints 560 / 640 / 900 / 1000px |
| Animations au scroll | ✅ IntersectionObserver |
| `prefers-reduced-motion` | ✅ respecté partout |
| Smooth scroll | ✅ natif + fallback JS |
| Compteurs animés | ✅ hero stats |
| Filtres portfolio | ✅ catégories |
| Lightbox | ✅ clavier + tactile |
| WhatsApp FAB | ✅ menu déroulant 4 options |
| Formulaire de contact | ✅ validation front + mailto |
| Nav sticky | ✅ blur backdrop |

---

## 🌐 Déploiement

### GitHub Pages

1. Allez dans **Settings → Pages**
2. Source : `main` branch, dossier `/ (root)`
3. Cliquez **Save** — le site sera disponible sur `https://oumar-bah.github.io/illiko-design/`

### Netlify / Vercel

Drag & drop du dossier, ou connectez le repo — déploiement automatique.

---

*Illiko Design © 2025 — Créations visuelles premium*
