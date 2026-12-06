## Description

PAYDAY 2 Heistelago est un **randomizer** pour **PAYDAY 2** basé sur [Archipelago](https://archipelago.gg), un système multi-jeux où les objets de chaque joueur sont dispersés dans les parties des autres.

Les **braquages** et les **difficultés** sont verrouillés derrière des objets trouvés dans le multiworld. Sécuriser des sacs et terminer des braquages envoie des « checks » aux autres joueurs. L'objectif : atteindre un **rang d'infamie** choisi. Le gameplay de base reste intact, seul le chemin à travers Crime.net change.

## Fonctionnalités

- Braquages et difficultés débloqués au fil des objets reçus (Progressive Difficulty, de Normal à Death Sentence)
- Checks envoyés en complétant un braquage sur chaque difficulté et en atteignant des paliers de sacs sécurisés
- Objets bonus (carte d'accès, body bag, pager supplémentaire...) et pièges envoyés par les autres joueurs, avec un effet différent en infiltration et en mode bruyant
- Profil de sauvegarde séparé : la progression normale du joueur n'est jamais touchée
- Menus nettoyés (entrées en ligne retirées) et écran de statut affichant la progression vers l'objectif
- Options YAML configurables : DLC possédés, braquages de départ, difficulté maximale, rang d'infamie visé, multiplicateur d'XP, pourcentage de pièges...

## Stack utilisée

- **Mod en jeu :** Lua (SuperBLT)
- **APWorld :** Python (objets, emplacements, logique et options pour Archipelago)
- **Client :** Python, communiquant avec le jeu via des fichiers JSON échangés environ chaque seconde (le Lua de PAYDAY 2 ne pouvant pas ouvrir de connexion réseau)
