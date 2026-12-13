# Revenir à une ancienne version du site

Chaque version publiée est gardée à 3 endroits : sur Vercel, sur GitHub (avec une étiquette, un « tag ») et, pour l'ancienne version de juillet, en copie complète sur ce PC.
En cas de souci après une publication, il suffit de revenir à la version précédente du tableau.

## Les versions publiées

| Version | Date | Contenu | Tag GitHub (commit) | Déploiement Vercel | Copie locale |
|---|---|---|---|---|---|
| **v3** | 13/12/2026 | v2 + page Workflow | `version-2026-12-13-workflow` | message « feat: Workflow page… » | via le tag |
| **v2** | 13/12/2026 | 3 projets Miysis, story Nomad, site allégé, corrections de l'audit | `version-2026-12-13` (`fd11d0c`) | `Ayg9DvKhZ…` (portfoliojonathancopine-rdjf3j60q-…) | via le tag |
| **v1** | 27/07/2026 | Ancienne version, en ligne jusqu'au 13/12/2026 | `version-2026-07-27` (`342ae85`) | `24fnsju39…` (portfoliojonathancopine-1iai0kn1d-…) | `backups/Site_ancienne_version_2026-07-27_342ae85.zip` |

## Méthode 1 : Vercel, en 1 minute (la plus simple)

1. Va sur vercel.com, projet **portfolio_jonathan_copine**, onglet **Deployments**.
2. Repère la version voulue (date et message du commit, voir le tableau).
3. Clique sur **⋯** puis **Instant Rollback** (ou **Promote**).
4. Le site revient à cette version en quelques secondes.

**À savoir** : après un Rollback, Vercel arrête de mettre le site à jour tout seul. Pour publier à nouveau plus tard, fais **⋯ → Promote** sur le dernier déploiement. C'est ce qui bloquait le site sur la version de juillet jusqu'au 13/12/2026.

Le projet Vercel a la « Deployment Retention » activée : les très vieux déploiements peuvent être supprimés. D'où les deux méthodes suivantes.

## Méthode 2 : la copie complète sur ce PC

`backups/Site_ancienne_version_2026-07-27_342ae85.zip` contient tout le site v1 tel qu'il était en ligne (pages, code, images, vidéos, CV : 136 fichiers, 480 Mo).

Pour la remettre en ligne, demande à Claude : « remets en ligne la sauvegarde du 27 juillet ». Techniquement :

1. Dézipper dans un dossier.
2. Ajouter dans ce dossier un fichier `vercel.json` contenant `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`, sans quoi les pages projet donnent une erreur 404 si on les recharge.
3. Publier ce dossier sur Vercel (`npx vercel deploy <dossier> --prod`, connexion Vercel requise).

Le dossier `backups/` n'est pas envoyé sur GitHub (trop lourd). Garde une copie du zip ailleurs (disque externe, Google Drive) si tu veux être tranquille.

## Méthode 3 : GitHub (le code source)

Chaque version a un tag sur GitHub (colonne « Tag GitHub »). Claude peut reprendre le code exact d'un tag et le republier : « reviens à la version `version-2026-12-13` ».

## Règle pour les prochaines publications

Avant chaque publication :

1. Poser un tag sur la version qui part en ligne.
2. Ajouter une ligne en haut du tableau.
3. Si la version actuellement en ligne n'existe pas dans GitHub, en faire d'abord une copie complète dans `backups/`.
