## Description

Une interface graphique développée en Swift basée sur clamAV, un anti virus utilisable sur Mac et Linux pour détecter de potentielles menaces.

Le logiciel interagit uniquement avec les composants de clamAV et sert d'interface graphique afin de manipuler plus facilement clamAV plutôt que de le faire en ligne de commandes, ce qui est fastidieux et plus dur à centraliser.

## Fonctionnalités

- Scan sur un dossier précis et tous ses fichiers et répertoires fils (en récursif)
- Profil d'analyse des fichiers: le logiciel n'analysera que les dossiers/fichiers avec un certain nom, pratique pour analyser toutes ses dépendances de code sans scanner le reste du disque par exemple !
- Scan automatique configurable sur la durée avec sélection de profil ou non
- Système de quarantaine et de fichiers sur liste blanche.
- Historique des scans effectués précédemment sur la machine.

## Stack utilisée

- Swift + SwiftUI
- ClamAV (dépendance, installation requise au préalable via HomeBrew sur MacOS)
- Sparkle (mise à jour de l'application)


## Captures d'écran

_Bientôt disponible_
