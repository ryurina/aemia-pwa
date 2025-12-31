# 📖 Guide Administrateur AEMIA

> Guide complet pour les administrateurs du site web AEMIA

---

## 📋 Table des Matières

1. [Accéder au Panneau Admin](#accéder-au-panneau-admin)
2. [Dashboard](#dashboard)
3. [Gestion des Demandes d'Inscription](#gestion-des-demandes-dinscription)
4. [Gestion des Utilisateurs](#gestion-des-utilisateurs)
5. [Gestion du Blog](#gestion-du-blog)
6. [Gestion des Messages](#gestion-des-messages)
7. [Bonnes Pratiques](#bonnes-pratiques)
8. [Résolution de Problèmes](#résolution-de-problèmes)

---

## 🔐 Accéder au Panneau Admin

### URL d'accès
```
https://votre-site.vercel.app/admin
```

### Prérequis
1. Avoir un compte utilisateur
2. Avoir le rôle **`admin`** dans la base de données
3. Être connecté au site

### Vérifier votre rôle

Si vous n'arrivez pas à accéder au panneau admin, vérifiez dans Supabase :

1. Allez sur [supabase.com](https://supabase.com) → Votre projet
2. **Table Editor** → `profiles`
3. Trouvez votre ligne avec votre email
4. Vérifiez que la colonne `role` = `'admin'`

Si ce n'est pas le cas, exécutez dans **SQL Editor** :
```sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'votre-email@example.com';
```

---

## 📊 Dashboard

### Vue d'ensemble

Le dashboard affiche :
- **Statistiques en temps réel**
  - Nombre total d'utilisateurs
  - Membres actifs
  - Demandes d'inscription en attente
  - Articles publiés
  - Activités à venir

- **Alertes**
  - Notification si des demandes sont en attente

- **Accès rapide**
  - Liens vers toutes les sections admin

### Utilisation quotidienne

**Routine recommandée (5-10 minutes/jour)** :
1. Vérifier les demandes en attente
2. Consulter les nouveaux messages
3. Vérifier les statistiques

---

## 👥 Gestion des Demandes d'Inscription

### Accès
`/admin/requests`

### Statuts possibles
- 🟠 **En attente** (pending) - Nouveaux, en attente de traitement
- 🟢 **Approuvées** (approved) - Validées, utilisateur devient membre
- 🔴 **Rejetées** (rejected) - Refusées avec raison

### Processus d'approbation

#### 1. Consulter les demandes
- Cliquez sur "Demandes d'inscription" dans le menu
- Les demandes en attente s'affichent en premier

#### 2. Examiner une demande
Vérifiez :
- ✅ Nom complet cohérent
- ✅ Email universitaire (@univ-antananarivo.mg de préférence)
- ✅ Matricule étudiant valide
- ✅ Niveau d'étude (L1, L2, L3, M1, M2)
- ✅ Motivation claire et sincère
- ✅ Informations cohérentes

#### 3. Approuver
```
Action : Cliquer sur "✓ Approuver"
Résultat : 
  - Le statut passe à "Approuvée"
  - L'utilisateur devient "membre"
  - Il peut maintenant se connecter pleinement
```

#### 4. Rejeter
```
Action : Cliquer sur "✗ Rejeter"
Pop-up : Entrer une raison claire du rejet
Exemples de raisons valides :
  - "Email non universitaire"
  - "Informations incomplètes"
  - "Ne fait pas partie de la mention MI"
  - "Matricule invalide"
```

### Filtres et recherche

**Filtrer par statut** :
- Cliquez sur "En attente" / "Approuvées" / "Rejetées"

**Rechercher** :
- Tapez nom, email ou matricule dans la barre de recherche

### Bonnes pratiques
- ⏰ Traiter les demandes sous **48h maximum**
- 📝 Toujours donner une **raison claire** lors d'un rejet
- ✅ Vérifier la **cohérence** des informations
- 💬 En cas de doute, contacter le demandeur par email

---

## 👤 Gestion des Utilisateurs

### Accès
`/admin/users`

### Vue d'ensemble

Liste complète de tous les utilisateurs avec :
- Nom et email
- Rôle actuel
- Niveau d'étude
- Statut (actif/inactif)
- Date d'adhésion

### Actions disponibles

#### 1. Changer le rôle

**Rôles disponibles** :
- 👑 **Admin** - Accès complet au panneau admin
- 👤 **Membre** - Membre actif de l'association
- 👥 **Visiteur** - Accès limité (par défaut)

**Comment faire** :
1. Trouvez l'utilisateur
2. Cliquez sur le dropdown du rôle
3. Sélectionnez le nouveau rôle
4. Confirmez

**⚠️ Attention** : Ne retirez pas le rôle admin à tous les admins !

#### 2. Activer/Désactiver un compte

**Utilisations** :
- Suspendre temporairement un membre
- Réactiver un ancien membre
- Gérer les départs

**Comment faire** :
1. Trouvez l'utilisateur
2. Cliquez sur le badge "Actif" ou "Inactif"
3. Confirmez

**Effet** :
- Actif → Peut se connecter et utiliser le site
- Inactif → Ne peut plus se connecter

#### 3. Modifier les informations

**Cliquez sur "Modifier"** pour éditer :
- Nom complet
- Rôle
- Niveau (L1, L2, L3, M1, M2)
- Matricule
- Téléphone
- Biographie
- Statut actif

### Filtres

- **Par rôle** : Tous / Admins / Membres / Visiteurs
- **Par statut** : Tous / Actifs / Inactifs
- **Recherche** : Nom, email, matricule

### Cas d'usage courants

#### Promouvoir un membre en admin
```
1. Aller dans "Utilisateurs"
2. Rechercher le membre
3. Cliquer sur "Modifier"
4. Changer le rôle en "Administrateur"
5. Sauvegarder
```

#### Désactiver un ancien membre
```
1. Trouver l'utilisateur
2. Cliquer sur le badge "Actif"
3. Confirmer la désactivation
```

#### Mettre à jour les informations
```
1. Cliquer sur "Modifier"
2. Modifier les champs nécessaires
3. Cliquer sur "Enregistrer"
```

---

## 📝 Gestion du Blog

### Accès
`/admin/blog`

### Liste des articles

Vue d'ensemble de tous les articles :
- 🟢 **Publiés** - Visibles par tous
- 🟠 **Brouillons** - Visibles seulement en admin

### Créer un nouvel article

#### 1. Cliquer sur "Nouvel article"

#### 2. Remplir le formulaire

**Titre** (obligatoire)
```
Exemple : "Introduction au Calcul Différentiel"
```

**Slug** (URL)
```
Généré automatiquement depuis le titre
Ou personnalisé : introduction-calcul-differentiel
URL finale : /blog/introduction-calcul-differentiel
```

**Catégorie**
- Mathématiques
- Informatique
- Tutoriels
- Actualités

**Extrait** (résumé)
```
Court résumé de l'article pour les aperçus (2-3 phrases)
```

**Tags**
```
Mots-clés séparés : Calcul, Dérivées, Mathématiques
```

**Contenu** (obligatoire)
```markdown
# Titre principal

Votre texte en **Markdown**

## Sous-titre

Formule inline : $E = mc^2$

Bloc de formule :
```math
\int_{a}^{b} f(x) dx = F(b) - F(a)
```
```

#### 3. Utiliser l'éditeur

**Toolbar Markdown** :
- **B** - Gras
- *I* - Italique
- H - Titre
- 🔗 - Lien
- `</>` - Code
- **∑** - Formule mathématique (LaTeX)

**Aperçu** :
- Cliquez sur "👁️ Aperçu" pour voir le rendu
- Vérifiez que les formules LaTeX s'affichent correctement

#### 4. Sauvegarder

**Options** :
- "Enregistrer brouillon" - Sauvegarde sans publier
- "Publier" - Rend l'article visible publiquement

### Modifier un article existant

1. Liste des articles (`/admin/blog`)
2. Cliquer sur "Modifier"
3. Faire les changements
4. Sauvegarder

### Publier/Dépublier

**Depuis la liste** :
- Cliquer sur "Publier" (article brouillon)
- Cliquer sur "Dépublier" (article publié)

**Utilité** :
- Dépublier temporairement pour modification
- Programmer la publication future

### Supprimer un article

1. Cliquer sur "Supprimer"
2. Confirmer (action irréversible !)

### Guide LaTeX rapide

**Formules inline** :
```markdown
La formule d'Euler : $e^{i\pi} + 1 = 0$
```

**Blocs de formules** :
````markdown
```math
\frac{d}{dx}(x^2) = 2x
```
````

**Symboles courants** :
- Fractions : `\frac{a}{b}`
- Intégrales : `\int_{a}^{b}`
- Sommes : `\sum_{i=1}^{n}`
- Limites : `\lim_{x \to 0}`
- Racines : `\sqrt{x}`
- Puissances : `x^2`
- Indices : `x_i`

### Bonnes pratiques blog

- ✅ Publier **régulièrement** (1-2 articles/semaine)
- ✅ Utiliser des **titres accrocheurs**
- ✅ Ajouter des **images** (quand la fonctionnalité sera disponible)
- ✅ Catégoriser correctement
- ✅ Ajouter des **tags pertinents**
- ✅ Relire avant de publier
- ✅ Vérifier les formules LaTeX
- ❌ Ne pas publier de contenu plagié
- ❌ Éviter les sujets sensibles/politiques

---

## 📧 Gestion des Messages

### Accès
`/admin/messages`

### Statuts

- 🟠 **Non lus** (unread) - Nouveaux messages
- 🔵 **Lus** (read) - Consultés
- 🟢 **Répondus** (replied) - Traités
- ⚪ **Archivés** (archived) - Anciens messages

### Consulter un message

1. Cliquez sur un message dans la liste
2. Le modal s'ouvre avec tous les détails
3. Le message passe automatiquement en "Lu"

### Informations disponibles

- Nom et email de l'expéditeur
- Sujet
- Message complet
- Date et heure d'envoi
- Adresse IP (si disponible)

### Actions

#### Répondre
```
1. Cliquer sur "Répondre par email"
2. Votre client email s'ouvre (Gmail, Outlook, etc.)
3. Le sujet est pré-rempli : "Re: [sujet original]"
4. L'email du destinataire est pré-rempli
5. Rédigez votre réponse
6. Envoyez
7. Revenez sur le site et changez le statut en "Répondu"
```

#### Changer le statut
```
1. Ouvrir le message
2. Sélectionner le nouveau statut dans le dropdown
3. Le statut est mis à jour automatiquement
```

#### Archiver
```
Utilisez "Archivé" pour les vieux messages traités
Cela nettoie la liste principale
```

#### Supprimer
```
⚠️ Action irréversible !
Réservé aux spams ou messages inappropriés
```

### Filtres

- Cliquez sur les boutons en haut :
  - Tous
  - Non lus
  - Lus
  - Répondus
  - Archivés

### Routine recommandée

**Quotidien** (5 min) :
1. Consulter les "Non lus"
2. Répondre aux urgents
3. Marquer les autres comme "Lu"

**Hebdomadaire** (15 min) :
1. Traiter tous les messages "Lus"
2. Répondre à tous
3. Archiver les traités

---

## ✅ Bonnes Pratiques

### Sécurité

- 🔐 **Ne jamais partager** vos identifiants admin
- 🔐 Utiliser un **mot de passe fort**
- 🔐 Se **déconnecter** après utilisation
- 🔐 Ne pas accéder au panneau admin depuis un ordinateur public

### Gestion des membres

- ⏰ Traiter les demandes **sous 48h**
- 📧 Répondre aux messages **sous 24-48h**
- ✅ Être **courtois** et **professionnel**
- 📝 **Documenter** les décisions importantes

### Contenu

- ✍️ Relire avant de publier
- 🎨 Soigner la **présentation**
- 📅 Publier **régulièrement**
- 🔍 Vérifier les **liens** et **formules**

### Communication

- 💬 Rester **courtois** même face aux critiques
- ⚡ Être **réactif** aux demandes urgentes
- 📢 Communiquer les **changements importants**
- 🤝 Travailler en **équipe** avec les autres admins

---

## 🔧 Résolution de Problèmes

### Je ne peux pas accéder au panneau admin

**Solutions** :
1. Vérifiez que vous êtes connecté
2. Vérifiez votre rôle dans Supabase (doit être `'admin'`)
3. Videz le cache du navigateur
4. Déconnectez-vous et reconnectez-vous

### Un article ne s'affiche pas

**Vérifications** :
1. Est-il **publié** ? (statut = publié)
2. Le slug est-il **unique** ?
3. Y a-t-il des **erreurs** dans le LaTeX ?
4. Rafraîchissez la page du blog

### Les formules LaTeX ne s'affichent pas

**Solutions** :
1. Vérifiez la syntaxe LaTeX
2. Utilisez bien les délimiteurs :
   - Inline : `$formule$`
   - Bloc : ` ```math ... ``` `
3. Consultez la [documentation KaTeX](https://katex.org/docs/supported.html)

### Un utilisateur ne peut pas se connecter

**Vérifications** :
1. Le compte est-il **actif** ?
2. L'email est-il **vérifié** ? (si confirmation activée)
3. Le rôle est-il au moins **"visiteur"** ?

### Les messages de contact ne sont pas reçus

**Vérifications** :
1. Vérifiez dans `/admin/messages`
2. Vérifiez les permissions Supabase
3. Testez en envoyant un message de test

### Problème de déploiement

**Solutions** :
1. Vérifiez les logs dans Vercel Dashboard
2. Vérifiez que les variables d'environnement sont définies
3. Testez le build localement : `npm run build`

---

## 📞 Support

### Besoin d'aide ?

1. **Documentation** : Consultez `/docs`
2. **Email technique** : aemia.dmi@gmail.com
3. **Autres admins** : Contactez les autres membres du bureau

### Signaler un bug

1. Notez les **étapes pour reproduire**
2. Faites une **capture d'écran** si possible
3. Notez votre **navigateur** et **système d'exploitation**
4. Envoyez à l'équipe technique

---

## 🔮 Pour aller plus loin

### Formations recommandées

- **Markdown** : [Markdown Guide](https://www.markdownguide.org/)
- **LaTeX** : [Overleaf Learn](https://www.overleaf.com/learn)
- **Gestion de communauté** : Bonnes pratiques de modération

### Ressources

- [Documentation Vue.js](https://vuejs.org/)
- [Documentation Supabase](https://supabase.com/docs)
- [Guide Tailwind CSS](https://tailwindcss.com/docs)

---

**Bon courage dans votre rôle d'administrateur ! 🎓**

*Guide maintenu par l'équipe technique AEMIA*
