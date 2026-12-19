---
slug: how-to-choose-a-compatible-motherboard
lang: fr
title: "Comment choisir une carte mère compatible"
seoTitle: "Comment choisir une carte mère compatible"
description: "Vérifications du socket, du chipset, de la mémoire, du facteur de forme, du BIOS, de l'extension et de l'autorisation pour choisir une carte mère adaptée à votre version."
category: "Choosing components"
tags:
  - "carte mère"
  - "jeu de puces"
  - "prise"
  - "facteur de forme"
  - "compatibilité"
published: 2026-11-01
updated: 2026-11-01
author: AppKitX Editorial
related:
  - how-to-choose-a-cpu
  - ddr4-vs-ddr5
  - how-to-check-pc-component-compatibility
references:
  - title: "Processeurs de bureau AMD Ryzen"
    publisher: "AMD"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen.html"
  - title: "Processeurs Intel Core"
    publisher: "Intel"
    url: "https://www.intel.com/content/www/us/en/products/details/processors/core.html"
  - title: "Norme SDRAM DDR5 (JESD79-5)"
    publisher: "JEDEC"
    url: "https://www.jedec.org/standards-documents/docs/jesd79-5"
  - title: "Spécifications PCI Express"
    publisher: "PCI-SIG"
    url: "https://pcisig.com/specifications"
---

La carte mère est la partie qui relie la construction : elle doit accepter le processeur, la mémoire, la carte graphique, le stockage, le refroidisseur et le boîtier. Une carte qui semble bonne sur une liste de fonctionnalités peut toujours échouer à la construction en raison d'une révision de socket, d'une exigence du BIOS, d'un en-tête manquant ou d'un problème d'autorisation.

Ce guide couvre les vérifications importantes avant d’acheter. Il ne recommande pas de cartes spécifiques, car la disponibilité, le micrologiciel et les prix varient selon les régions.

## Commencez par le socket CPU

Le processeur et la carte mère doivent partager un socket. C'est la première règle stricte de compatibilité. Le socket détermine également le montage du refroidisseur, la génération de mémoire et le chemin de mise à niveau de la plate-forme.

Consultez la liste de prise en charge du processeur du fournisseur de la carte mère pour connaître le modèle de carte exact et la révision matérielle. Une carte peut prendre en charge un processeur uniquement après une mise à jour du BIOS, et certaines cartes ne peuvent pas mettre à jour le BIOS sans qu'un processeur pris en charge soit installé. Recherchez une fonctionnalité USB BIOS-flash si vous envisagez d'installer un processeur lancé après la carte.

Vérifiez également :

- le **chipset**, qui détermine des fonctionnalités telles que l'overclocking du processeur, l'allocation de voies PCIe, la prise en charge M.2, les ports USB et la mise en réseau ;
- la **génération de mémoire et la capacité maximale** ;
- le **nombre d'emplacements mémoire** et si la carte prend en charge le kit que vous prévoyez d'utiliser ;
- la conception **Power Delivery** et les dissipateurs thermiques, en particulier pour les processeurs à nombre élevé de cœurs ;
- le **facteur de forme** et la compatibilité du boîtier.

## Comprendre le chipset, pas seulement le prix

Les chipsets se situent sous le processeur dans la hiérarchie des plates-formes. Ils ajoutent ou limitent des fonctionnalités et peuvent affecter le nombre d’appareils que vous pouvez connecter simultanément.

Les différences typiques incluent :

- si le processeur peut être overclocké ;
- combien de voies PCIe sont disponibles pour les cartes graphiques et les disques M.2 ;
- combien de ports USB sont fournis et à quelle vitesse ;
- si la carte prend en charge le RAID, des ports SATA supplémentaires ou plusieurs emplacements M.2 ;
- si la carte inclut le Wi-Fi et quelle version ;
- combien de collecteurs de ventilateur et de pompe sont disponibles.

Un chipset premium n’est pas automatiquement le bon choix. Si vous n'avez pas besoin de voies, de ports ou de fonctionnalités d'overclocking supplémentaires, un chipset de milieu de gamme peut laisser plus de budget pour le CPU, le GPU ou le stockage.

## Choisissez un facteur de forme adapté au cas

Les facteurs de forme de la carte mère sont des tailles standardisées, mais les détails varient. La spécification du cas répertorie les facteurs de forme pris en charge ; vérifiez-le avant d'acheter.

| Facteur de forme | Utilisation typique                                             | Que vérifier                                                                                                  |
| ---------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| ATX              | Versions pleine grandeur avec plus d'emplacements et d'en-têtes | Prise en charge du boîtier, autorisation GPU, espace de gestion des câbles                                    |
| Micro-ATX        | Des versions plus petites avec la plupart des fonctionnalités   | Nombre d'emplacements, disposition M.2, connecteurs de ventilateur, dégagement                                |
| Mini-ITX         | Constructions à petit facteur de forme                          | Emplacement PCIe unique, nombre d'emplacements mémoire, hauteur du refroidisseur, type de bloc d'alimentation |
| E-ATX            | Station de travail ou versions haut de gamme                    | Prise en charge du boîtier, disposition des entretoises, acheminement des câbles, dégagement du GPU           |

Une carte plus petite peut économiser de l'espace, mais elle peut avoir moins de connecteurs de ventilateur, moins d'emplacements de mémoire, un seul emplacement M.2 ou une disposition qui entre en conflit avec un grand refroidisseur ou une carte graphique. Vérifiez la disposition physique de la carte, pas seulement le nom du facteur de forme.

## Mémoire : génération, emplacements et validation

La DDR4 et la DDR5 sont physiquement codées différemment et ne sont pas interchangeables. La carte mère détermine la génération dont vous avez besoin. Au cours d'une génération, vérifiez :

- **Capacité maximale :** le maximum officiel de la carte peut être inférieur à celui du processeur.
- **Nombre d'emplacements :** deux emplacements peuvent constituer un avantage pour l'intégrité du signal, mais limitent l'expansion future.
- **Liste de support de mémoire :** la liste des fournisseurs qualifiés (QVL) du fournisseur répertorie les kits qui ont été testés, mais elle n'est pas exhaustive.
- **Vitesses prises en charge :** une carte peut prendre en charge une vitesse de mémoire élevée uniquement avec un processeur spécifique, une version du BIOS ou une configuration à deux DIMM.
- **Prise en charge EXPO/XMP :** l'activation d'un profil de mémoire est une forme d'overclocking ; ce n'est pas garanti sur chaque combinaison.

Pour une comparaison détaillée des deux générations de mémoire, voir [DDR4 vs DDR5](/fr/guides/ddr4-vs-ddr5/).

## Emplacements d'extension et disposition M.2

Les tableaux modernes partagent des voies entre les appareils. Un emplacement M.2 peut désactiver un port SATA, ou un deuxième emplacement PCIe peut fonctionner avec un nombre de voies inférieur lorsque le premier emplacement est rempli. Lisez le schéma fonctionnel ou le tableau de partage de voie du manuel.

Vérifiez :

- la longueur physique et électrique de chaque emplacement PCIe ;
- le nombre d'emplacements M.2 et les longueurs de modules prises en charge ;
- si un emplacement M.2 possède son propre dissipateur thermique ;
- si les emplacements M.2 partagent la bande passante avec les ports SATA ou l'emplacement graphique ;
- le nombre de ports SATA et leur orientation ;
- si la carte comprend des en-têtes Thunderbolt ou USB4, et ce dont ils ont besoin.

Si vous envisagez d'ajouter une carte de capture, un deuxième GPU ou plusieurs disques NVMe, l'allocation des voies compte plus que le nombre d'emplacements.

## Connectivité et en-têtes

Le panneau d'E/S arrière n'est qu'une partie de la connectivité. Les en-têtes du panneau avant déterminent ce que vous pouvez connecter au boîtier.

Vérifiez :

- Ports USB sur le panneau arrière et connecteurs internes pour USB sur le panneau avant ;
- Vitesse et contrôleur Ethernet ;
- Version Wi-Fi et Bluetooth, si incluse ;
- codec et sorties audio ;
- les collecteurs de ventilateurs et de pompes, y compris leurs valeurs nominales actuelles ;
- En-têtes RVB/ARVB, si vous les utilisez ;
- en-têtes audio, alimentation et réinitialisation du panneau avant ;
- des LED de débogage ou un affichage de code POST, qui facilitent le dépannage.

Une carte avec les ports arrière droits mais pas de connecteur interne pour le port USB-C de votre boîtier peut vous obliger à utiliser le panneau arrière à la place.

## Alimentation électrique et refroidissement

Le module régulateur de tension (VRM) convertit l'alimentation du processeur. Un VRM puissant avec des dissipateurs thermiques adéquats est plus important pour les processeurs à grand nombre de cœurs et les charges soutenues. Un VRM de base peut convenir à un processeur à faible consommation, mais peut ralentir ou chauffer avec un processeur exigeant.

Recherchez :

- le nombre d'étages de puissance et leurs calibres, si le vendeur les publie ;
- Taille du dissipateur thermique et débit d'air du VRM ;
- si les limites de puissance de la carte sont configurées de manière conservatrice ou agressive ;
- les connecteurs d'alimentation du processeur (8 broches, 4 broches ou les deux) ;
- le comportement du conseil d'administration sous une charge soutenue lors d'examens indépendants.

L'affirmation annoncée par une carte "prend en charge les processeurs de 200 W" ne garantit pas qu'elle supportera cette charge silencieusement dans un boîtier fermé. Les critiques et les conseils d'alimentation du manuel sont plus utiles.

## BIOS, firmware et révisions

Les cartes mères reçoivent des mises à jour du micrologiciel pour la prise en charge du processeur, la compatibilité de la mémoire, la sécurité et les corrections de bogues. Avant d'acheter :

- vérifiez la liste de prise en charge du processeur de la carte pour votre processeur exact ;
- vérifiez la version minimale du BIOS requise ;
- vérifiez si la carte peut mettre à jour le BIOS sans processeur, mémoire ou carte graphique ;
- vérifiez la révision matérielle de la carte, qui peut modifier les composants ou le support ;
- vérifiez la garantie et la politique de mise à jour du fournisseur.

Une carte qui nécessite un BIOS plus récent que celui installé peut ne pas démarrer immédiatement. Si vous ne pouvez pas le mettre à jour vous-même, achetez auprès d'un vendeur qui peut confirmer la version installée ou choisissez une carte dotée d'une fonction de mise à jour appropriée.

## Liquidation et forme physique

Mesurez l'espace à l'intérieur du boîtier :

- **Hauteur du refroidisseur du processeur :** hauteur maximale du refroidisseur du boîtier et position du socket de la carte.
- **Hauteur de la mémoire :** les dissipateurs thermiques à mémoire de grande taille peuvent entrer en conflit avec un grand refroidisseur d'air.
- **Longueur et épaisseur de la carte graphique :** la longueur maximale du GPU du boîtier et l'espacement des emplacements de la carte.
- **Espace radiateur :** montage supérieur, avant et arrière, plus épaisseur du ventilateur.
- **Acheminement des câbles :** espace derrière le plateau de la carte mère et dégagement pour les câbles 24 broches et EPS.
- **Longueur du bloc d'alimentation :** en particulier dans les petits cas.
- **Cages de disques :** qu'elles bloquent la circulation de l'air ou le dégagement du GPU.

Une carte peut s'adapter au boîtier tout en rendant difficile la gestion des câbles ou l'installation du refroidisseur. Vérifiez les journaux de construction ou les dimensions du manuel si vous n'êtes pas sûr.

## Un processus de sélection pratique

1. **Choisissez d'abord le processeur.** Les fonctionnalités du socket et de la plate-forme en découlent.
2. **Énumérez les fonctionnalités dont vous avez besoin.** Génération de mémoire, nombre M.2, USB, réseau, Wi-Fi et connecteurs de ventilateur.
3. **Choisissez un facteur de forme.** Confirmez que le boîtier le prend en charge et qu'il y a de la place pour le refroidisseur et le GPU.
4. **Sélectionnez les cartes avec le bon chipset.** Comparez le VRM, le partage de voies et les E/S arrière.
5. **Vérifiez la liste de prise en charge du processeur et les exigences du BIOS.** Confirmez la révision exacte.
6. **Vérifiez la prise en charge de la mémoire.** Utilisez le QVL et la prise en charge officielle de la mémoire du processeur.
7. **Vérifiez le dégagement.** Refroidisseur, GPU, radiateur, bloc d'alimentation et acheminement des câbles.
8. **Vérifiez la garantie et le vendeur.** Confirmez que la carte est neuve, que la révision est connue et que la politique de retour est acceptable.

## Erreurs courantes

- **Acheter une carte sans vérifier les exigences du BIOS.** Un processeur pris en charge peut ne pas démarrer sur un firmware plus ancien.
- **En supposant que tous les emplacements M.2 soient indépendants.** Le partage de voies peut désactiver les ports SATA ou réduire la bande passante PCIe.
- **Ignorer la prise en charge de la mémoire QVL et de la mémoire CPU.** Les kits haute vitesse peuvent ne pas fonctionner à leur profil nominal.
- **Choisir une carte uniquement par le nom du chipset.** L'implémentation, le VRM et la disposition sont importants.
- **Oublier les en-têtes du panneau avant.** Un port USB-C sur le boîtier nécessite un en-tête correspondant.
- **Ignorer les révisions matérielles.** Le même nom de modèle peut être livré avec différents composants.
- **En supposant qu'une petite carte coûte moins cher.** Les cartes à petit facteur de forme peuvent entraîner un supplément.

## Limites de ce guide

Les fonctionnalités de la carte mère et le micrologiciel changent avec les révisions, et les listes de support des fournisseurs ne sont pas toujours complètes. Ce guide ne peut pas confirmer qu'une carte spécifique prendra en charge un processeur, un kit de mémoire ou un refroidisseur spécifique. Vérifiez le manuel du modèle exact, la liste de prise en charge du processeur, la mémoire QVL et la révision avant d'acheter. Si la carte est utilisée, confirmez sa révision et si le BIOS a été modifié.
