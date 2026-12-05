# 💼 Portfolio & Site Vitrine Moderne - SANA Ali (Comptable)

Ce projet est un template de site vitrine haut de gamme, moderne et interactif ("Fintech & Accounting"), conçu pour **SANA Ali**, Comptable & Consultant Financier.

---

## 🚀 Démarrage Rapide

### 1. Installation des dépendances
Dans le terminal, rendez-vous dans le dossier du projet :
```bash
cd /home/inno/dev/portfolio-sana-ali
npm install
```

### 2. Lancement en mode développement
```bash
npm run dev
```
Ouvrez ensuite le lien affiché dans votre navigateur (généralement `http://localhost:3000`).

### 3. Compilation pour la production
```bash
npm run build
```
Les fichiers prêts pour le déploiement seront générés dans le dossier `dist/`.

---

## 🎨 Comment personnaliser le profil ? (Template 100% Modulaire)

Toutes les informations du site sont centralisées dans un seul fichier :
👉 **`src/data/profile-data.js`**

Vous n'avez pas besoin de toucher au code HTML ou CSS pour changer vos informations ! Ouvrez simplement ce fichier pour mettre à jour :

1. **Vos informations personnelles** :
   - `fullName` : Votre nom complet.
   - `role` : Votre titre professionnel.
   - `shortBio` & `fullBio` : Vos textes de présentation.
   - `avatar` : URL ou chemin vers votre photo de profil.
   - `email`, `phone`, `whatsapp`, `linkedin` : Vos coordonnées directes (le bouton WhatsApp pré-remplit automatiquement un message poli pour vos futurs clients !).

2. **Vos statistiques & chiffres clés** :
   - Années d'expérience, bilans clôturés, nombre d'entreprises accompagnées, etc.

3. **Vos services & prestations** :
   - Ajoutez ou retirez des services (Tenue comptable, Clôture fiscale, Paie & RH, Audit, Business Plan).

4. **Vos logiciels & outils maîtrisés** :
   - Sage, SAP, QuickBooks, Pennylane, Excel Avancé, SYSCOHADA, etc. avec le pourcentage de maîtrise.

5. **Le simulateur de devis interactif** :
   - Modifiez les tarifs de base, les statuts juridiques et la devise (`FCFA`, `EUR`, `$`, etc.) dans `calculatorConfig`.

6. **Votre parcours & diplômes** :
   - Timeline de vos expériences en cabinet ou entreprise.

7. **Témoignages & Avis clients** :
   - Ajoutez les retours de vos clients satisfaits.

---

## 🌟 Fonctionnalités Incluses

- 🌓 **Mode Sombre / Clair** automatique et commutable avec persistance dans le navigateur.
- 🧮 **Simulateur d'honoraires interactif** : Vos prospects peuvent choisir leur type d'entreprise et cocher leurs besoins pour estimer leur budget mensuel en direct !
- ⚡ **Compteurs animés** au défilement (IntersectionObserver).
- 📱 **100% Responsive & Mobile First** : Menu tiroir animé et mise en page fluide sur smartphone, tablette et grand écran.
- 💬 **Bouton WhatsApp direct** configuré avec votre numéro pour capter des clients immédiatement.
- 📩 **Formulaire de contact & de diagnostic** avec validation dynamique.
- 💎 **Design Fintech moderne** : Glassmorphism, typographie *Plus Jakarta Sans*, badges lumineux et palette émeraude professionnelle.
# portofolio-sana-ali

## Lancer le site en local
- Windows : double-clic sur `LANCER.bat`
- Mac/Linux : `./LANCER.sh`
- Ou : `npm start`
Puis ouvrir http://localhost:3000 (le service worker et la PWA nécessitent un serveur, pas un double-clic sur index.html).
