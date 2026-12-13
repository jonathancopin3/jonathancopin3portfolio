# Page Workflow : mode d'emploi

Adresse : https://portfoliojonathancopine.vercel.app/workflow

Tous les textes et images de la page sont dans un seul fichier : `src/data/workflow.ts`.
On modifie, on enregistre, la page se met à jour (en local avec `npm run dev`).

## Lien pour ta bio (Instagram, LinkedIn, Behance)

Texte conseillé : `Discover my workflow →`

Lien : `https://portfoliojonathancopine.vercel.app/workflow`

Sur le site, le lien est déjà dans le menu (« Workflow ») et sous ton texte « About Me » (bouton « Discover my workflow »).

## Modifier un outil

Dans `src/data/workflow.ts`, liste `TOOLS`, trouve l'outil et change :

- `role` : la ligne toujours visible sur la carte.
- `detail` : le texte qui s'affiche quand la carte s'ouvre (survol sur ordinateur, toucher sur mobile).
- `steps` : les étapes où l'outil sert (`'base'`, `'generate'`, `'integrate'`, `'finish'`). L'outil s'allume quand on choisit une de ces étapes.
- `core: true` : ajoute le badge « Core » (outil phare).

## Ajouter un outil

Copie un bloc existant dans `TOOLS` et adapte-le :

```ts
{
    id: 'substance', name: 'Substance Painter', monogram: 'Sp', category: '3d',
    role: 'Texturing',
    detail: 'Texturing of the product materials.',
    steps: ['base'],
},
```

- `monogram` : 1 à 3 lettres dessinées dans l'icône blanche.
- `category` : l'id d'une catégorie de `TOOL_CATEGORIES` (`3d`, `ai-image`, `ai-video`, `post`, `design`, `dev`).
- L'ordre dans la liste est l'ordre d'affichage.

Pour retirer un outil : supprime son bloc.

## Image d'exemple sur une carte (optionnel)

1. Mets l'image dans `public/Images_Projets/Workflow/` (JPG ou PNG, 1280 px de large suffit).
2. Ajoute `example: '/Images_Projets/Workflow/nom_du_fichier.jpg'` dans le bloc de l'outil.

Elle apparaît dans la carte ouverte.

## Images du breakdown FN SEA DEFNDER (section « Breakdown »)

La section reste cachée sur le site en ligne tant que les images n'existent pas (sur localhost, tu vois des cadres nommés à leur place). Dépose ces 3 fichiers dans `public/Images_Projets/Workflow/`, avec exactement ces noms :

| Fichier | Contenu | Format conseillé |
|---|---|---|
| `FN_SEA_1_blocking.jpg` | Rendu du blocking 3D (3ds Max), même cadrage que le final | 2400 × 1350 px (16:9) |
| `FN_SEA_2_raw_generation.jpg` | Génération IA brute, avant retouche | 2400 × 1350 px (16:9) |
| `FN_SEA_3_photoshop_layers.jpg` | Capture des calques Photoshop (ou calques éclatés) | 2400 × 1350 px (16:9) |

Le visuel final existe déjà : `public/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_hero.jpg`.

- Le comparateur avant/après utilise `FN_SEA_2_raw_generation.jpg` (avant) et le final (après).
- La grille de 4 images utilise les 3 fichiers + le final.

Ensuite `npm run build` (les versions WebP légères sont créées automatiquement) et publication. Le comparateur apparaît dès que la génération brute existe ; la grille dès que les 3 fichiers existent.

## Textes des étapes, du haut de page et de la fin

Toujours dans `src/data/workflow.ts` : `WORKFLOW_HERO`, `WORKFLOW_STEPS`, `WORKFLOW_PROOF`, `WORKFLOW_CTA`.

Les illustrations vectorielles des 4 étapes sont dans `src/components/workflow/Illustrations.tsx`.
