# 🌿 Quali-Expert — Site Web Corporate

Site web professionnel pour le cabinet de conseil ISO **Quali-Expert**.

## Stack Technique

- **Frontend** : Next.js 14 + TypeScript + Tailwind CSS
- **Backend** : Next.js API Routes
- **Email** : Nodemailer (Gmail / SMTP)
- **Icônes** : Lucide React
- **Police** : Poppins (Google Fonts)

---

## 🚀 Démarrage rapide

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer les variables d'environnement

Copiez le fichier exemple et remplissez vos informations :

```bash
cp .env.local.example .env.local
```

Éditez `.env.local` :

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe-application
SMTP_TO=contact@quali-expert.ma
NEXT_PUBLIC_WHATSAPP_NUMBER=212600000000
```

> **Note Gmail** : Utilisez un "Mot de passe d'application" (pas votre mot de passe habituel).
> Activez-le sur : myaccount.google.com → Sécurité → Mots de passe des applications

### 3. Lancer en développement

```bash
npm run dev
```

Le site est disponible sur : **http://localhost:3000**

### 4. Build de production

```bash
npm run build
npm start
```

---

## 📁 Structure du projet

```
quali-expert/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts        # API endpoint formulaire contact
│   │   ├── globals.css             # Styles globaux + Tailwind
│   │   ├── layout.tsx              # Layout racine + métadonnées SEO
│   │   └── page.tsx                # Page principale (assemblage sections)
│   └── components/
│       ├── layout/
│       │   ├── Navbar.tsx          # Navigation sticky + dropdown
│       │   └── Footer.tsx          # Pied de page complet
│       ├── sections/
│       │   ├── HeroSection.tsx     # Section héro avec stats
│       │   ├── ServicesSection.tsx # Grille des 5 services
│       │   ├── NormsSection.tsx    # Les 5 normes ISO
│       │   ├── ValueSection.tsx    # Proposition de valeur (dark)
│       │   ├── MethodologySection.tsx # 4 étapes méthode
│       │   ├── CTASection.tsx      # Appel à l'action
│       │   └── ContactSection.tsx  # Formulaire de contact
│       └── ui/
│           └── WhatsAppButton.tsx  # Bouton flottant WhatsApp
├── public/                         # Assets statiques
├── .env.local.example              # Template variables d'environnement
├── .gitignore
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## 🌐 Déploiement sur Vercel

### Option 1 — CLI Vercel (recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
```

### Option 2 — Via GitHub

1. Pushez le projet sur GitHub
2. Allez sur [vercel.com](https://vercel.com) → "New Project"
3. Importez votre dépôt GitHub
4. Ajoutez les variables d'environnement dans **Settings → Environment Variables**
5. Cliquez **Deploy**

### Variables d'environnement Vercel

À configurer dans le dashboard Vercel → Settings → Environment Variables :

| Clé | Valeur |
|-----|--------|
| `SMTP_HOST` | smtp.gmail.com |
| `SMTP_PORT` | 587 |
| `SMTP_USER` | votre-email@gmail.com |
| `SMTP_PASS` | votre-app-password |
| `SMTP_TO` | contact@quali-expert.ma |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | 212600000000 |

---

## ✏️ Personnalisation

### Couleurs
Modifiez dans `tailwind.config.ts` → `theme.extend.colors`

### Contenu
- Textes → directement dans les composants `src/components/sections/`
- Email → `contact@quali-expert.ma` dans `Footer.tsx` et `ContactSection.tsx`
- Téléphone → `+212 6 00 00 00 00` dans les mêmes fichiers
- WhatsApp → variable `NEXT_PUBLIC_WHATSAPP_NUMBER` dans `.env.local`

### Logo
Remplacez le SVG inline dans `Navbar.tsx` et `Footer.tsx` par votre logo importé :
```tsx
import Image from "next/image";
import logo from "@/public/logo.png";
// <Image src={logo} alt="Quali-Expert" width={120} height={40} />
```

---

## 📧 Configuration email alternatives

### Avec Resend (recommandé en production)
```bash
npm install resend
```

### Avec Brevo (Sendinblue)
```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=votre-login@brevo.com
SMTP_PASS=votre-cle-api
```

---

## 🔒 SEO

Le site inclut :
- Métadonnées Open Graph
- Balises `robots`
- Titres et descriptions optimisés
- Polices optimisées avec `next/font`
- Images avec `next/image` (lazy loading)

---

**Quali-Expert** · Conseil ISO & Management de la Qualité · Casablanca, Maroc
