---
slug: how-to-check-pc-component-compatibility
lang: fr
title: "Comment vérifier la compatibilité des composants PC"
seoTitle: "Comment vérifier la compatibilité des composants PC"
description: "Une liste de contrôle pratique pour la compatibilité du processeur, de la carte mère, de la mémoire, du GPU, du bloc d'alimentation, du boîtier, du refroidisseur et du stockage avant d'acheter."
category: "Compatibility"
tags:
  - "compatibilité"
  - "planification de la construction"
  - "carte mère"
  - "psu"
  - "dédouanement"
published: 2026-11-01
updated: 2026-11-01
author: AppKitX Editorial
related:
  - how-to-choose-a-cpu
  - how-to-choose-a-compatible-motherboard
  - a-practical-guide-to-building-your-first-desktop-pc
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
  - title: "Spécifications de Windows 11 et configuration système requise"
    publisher: "Microsoft"
    url: "https://www.microsoft.com/en-us/windows/windows-11-specifications"
---

La plupart des erreurs de compatibilité ne sont pas exotiques. Il s'agit d'un CPU qui ne rentre pas dans le socket, d'une mémoire de mauvaise génération, d'un GPU trop long pour le boîtier, d'un refroidisseur qui bloque le panneau latéral, ou encore d'une alimentation sans le bon connecteur. Une liste de contrôle les récupère avant de commander.

Ce guide passe en revue les vérifications dans l'ordre logique : plate-forme, mémoire, extension, alimentation, ajustement physique et logiciel.

## La liste de contrôle de compatibilité

| Vérifier                                  | Que comparer                                                         | Où confirmer                                                         |
| ----------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Prise CPU                                 | Socket CPU vs socket carte mère                                      | Liste de support du processeur de la carte mère                      |
| Prise en charge du BIOS                   | Modèle de processeur par rapport à la version minimale du BIOS       | Page d'assistance et manuel de la carte mère                         |
| Génération de mémoire                     | DDR4 contre DDR5                                                     | Spécifications de la carte mère et prise en charge de la mémoire CPU |
| Emplacements mémoire                      | Configuration du kit par rapport au nombre d'emplacements            | Manuel de la carte mère et QVL                                       |
| Autorisation du GPU                       | Longueur, épaisseur, hauteur de la carte                             | Spécification du boîtier et dimensions du GPU                        |
| Dégagement du refroidisseur de processeur | Hauteur du refroidisseur, taille du radiateur, hauteur de la mémoire | Manuels du boîtier, du refroidisseur et de la carte mère             |
| Alimentation du bloc d'alimentation       | Charge soutenue et marge transitoire                                 | Recommandations GPU/CPU et examen du bloc d'alimentation             |
| Connecteurs d'alimentation                | Processeur EPS, PCIe, 12V-2x6                                        | Liste des câbles PSU et manuel GPU                                   |
| Stockage                                  | Longueur/clé M.2, ports SATA, partage de voie                        | Manuel de la carte mère                                              |
| Facteur de forme du boîtier               | ATX, micro-ATX, mini-ITX, E-ATX                                      | Spécification du cas                                                 |
| Panneau avant                             | Connecteurs USB-C, audio, alimentation/réinitialisation              | Manuel de la carte mère et liste des câbles du boîtier               |
| Afficher les sorties                      | Version HDMI/DisplayPort, résolution, taux de rafraîchissement       | Spécifications du GPU et du moniteur                                 |
| Système d'exploitation                    | TPM, démarrage sécurisé, prise en charge du processeur               | Exigences du système d'exploitation et manuel de la carte mère       |

## 1. Prise CPU et carte mère

Le CPU doit s'adapter au socket de la carte mère. C'est une règle stricte ; les adaptateurs ne sont pas une option pratique pour les processeurs de bureau modernes.

Dans un socket, vérifiez la liste de prise en charge du processeur de la carte mère pour connaître le modèle exact. Une carte peut prendre en charge un processeur uniquement après une mise à jour du BIOS, et certaines cartes ne peuvent pas être mises à jour sans qu'un processeur pris en charge soit installé. Si la carte dispose d'une fonction USB BIOS-flash, vous pourrez peut-être la mettre à jour sans démarrer.

Vérifiez également la **révision matérielle** de la carte. Les fournisseurs modifient parfois les composants ou le support sans changer le nom marketing.

## 2. Génération et configuration de mémoire

DDR4 et DDR5 ont des clés différentes et ne sont pas interchangeables. Confirmez le type de mémoire de la carte mère avant d'acheter un kit.

Vérifiez ensuite :

- la capacité maximale et le nombre d'emplacements ;
- la vitesse prise en charge pour le nombre de modules que vous envisagez d'installer ;
- la liste des fournisseurs qualifiés de la carte mère ;
- la prise en charge officielle de la mémoire du processeur ;
- hauteur du module et dégagement du refroidisseur ;
- si le kit nécessite EXPO/XMP et si la carte le prend en charge.

Deux modules sont généralement plus faciles à utiliser sur le contrôleur de mémoire que quatre. Si vous envisagez de remplir les quatre emplacements, consultez les instructions de la carte pour cette configuration.

## 3. Dégagement et alimentation de la carte graphique

Mesurez la longueur, l'épaisseur et la hauteur maximales du GPU du boîtier. Comparez-les avec les dimensions de la carte, pas seulement avec son nombre d'emplacements. Vérifiez également :

- espace pour le câble d'alimentation et son rayon de courbure ;
- si un ventilateur ou un radiateur avant réduit la longueur disponible ;
- si la carte bloque les baies de lecteur ou le panneau latéral ;
- si un support est nécessaire ;
- si le boîtier dispose d'un débit d'air suffisant pour la puissance thermique de la carte.

Pour l'alimentation, vérifiez la puissance du bloc d'alimentation recommandée et le type de connecteur du GPU. Une carte avec un connecteur 12V-2x6 nécessite un câble d'alimentation compatible ou un adaptateur approuvé par le fabricant. Ne réutilisez pas les câbles modulaires d’un autre bloc d’alimentation.

## 4. Refroidisseur de processeur et dégagement du boîtier

Vérifiez la hauteur du refroidisseur par rapport à la hauteur maximale du refroidisseur de processeur du boîtier. Pour le refroidissement liquide, vérifiez la taille du radiateur et les emplacements de montage, ainsi que l'épaisseur du radiateur et des ventilateurs.

Vérifiez également :

- hauteur de la mémoire par rapport au surplomb du refroidisseur ;
- si le refroidisseur bloque l'emplacement PCIe supérieur ;
- si les ventilateurs du refroidisseur entrent en conflit avec le ventilateur d'extraction arrière ;
- si le kit de montage prend en charge votre prise ;
- si le boîtier dispose de suffisamment de connecteurs de ventilateur et de pompe.

Un refroidisseur peut s'adapter au boîtier mais rend néanmoins difficile l'installation de la mémoire ou le routage des câbles.

## 5. Dimensionnement de l'alimentation et connecteurs

Estimez la charge soutenue du système et ajoutez une marge pour les pics transitoires. Vérifiez la sortie 12 V du bloc d'alimentation, pas seulement la puissance totale. Confirmez les connecteurs CPU EPS et GPU et vérifiez les longueurs de câble adaptées à votre boîtier.

Un bloc d’alimentation suffisamment puissant mais dépourvu du bon connecteur n’est pas compatible. Un bloc d'alimentation avec le bon connecteur mais le mauvais brochage du câble peut être dangereux. Utilisez les câbles fournis avec le bloc d'alimentation.

## 6. Stockage et partage de voies

Vérifiez les emplacements M.2 de la carte mère :

- longueurs prises en charge (2 280, 2 242, 2 230) ;
- Prise en charge PCIe ou SATA ;
- partage de voie avec des ports SATA ou des emplacements PCIe ;
- dégagement du dissipateur thermique ;
- si le slot est accessible sous le GPU.

Un disque physiquement adapté peut ne pas fonctionner à sa vitesse nominale si l'emplacement est d'une génération inférieure ou partage des voies. Pour les disques SATA, vérifiez le nombre de ports et s'ils sont désactivés par un périphérique M.2.

## 7. Facteur de forme du boîtier et panneau avant

Confirmez que le boîtier prend en charge le facteur de forme de la carte mère. Vérifiez ensuite :

- connecteurs USB-C et audio sur le panneau avant ;
- supports de ventilateur et de radiateur;
- Longueur du bloc d'alimentation ;
- baies de lecteur ;
- espace de routage des câbles ;
- filtres à poussière et flux d'air.

Un boîtier peut prendre en charge la carte mais pas le refroidisseur, le GPU ou le bloc d'alimentation que vous avez choisi. Vérifiez la liste complète des autorisations, pas seulement le facteur de forme.

## 8. Afficher les sorties et surveiller

Vérifiez les sorties du GPU et les entrées du moniteur. Confirmez la version de HDMI ou DisplayPort, la résolution et le taux de rafraîchissement maximum, et si la synchronisation adaptative est prise en charge sur cette connexion.

Un moniteur à rafraîchissement élevé peut avoir besoin de DisplayPort plutôt que de HDMI, et le câble doit prendre en charge la bande passante requise. Consultez le manuel du moniteur pour connaître le mode exact.

## 9. Système d'exploitation et micrologiciel

Si vous envisagez d'installer Windows 11, vérifiez la configuration minimale requise : un processeur 64 bits compatible, 4 Go de RAM, 64 Go de stockage, UEFI avec capacité de démarrage sécurisé, TPM 2.0 et un GPU compatible DirectX 12. Ce sont des minimums et non des recommandations pour une construction confortable.

Activez les paramètres corrects du micrologiciel (UEFI, Secure Boot, TPM) et confirmez que la carte mère les prend en charge. Certaines cartes sont livrées avec Secure Boot désactivé ou avec un mode de micrologiciel qui doit être modifié.

Pour Linux ou un autre système d'exploitation, vérifiez la prise en charge des pilotes pour le GPU, le Wi-Fi, Ethernet et le contrôleur de stockage. Un composant qui fonctionne sous Windows peut nécessiter un noyau plus récent ou un pilote propriétaire.

## 10. Vérifications de l'assemblage physique

Avant l'assemblage, disposez les pièces et vérifiez :

- les entretoises correspondent aux trous de montage de la carte mère ;
- le blindage E/S est installé ou la carte possède un blindage intégré ;
- le marqueur d'orientation du processeur correspond au socket ;
- la mémoire est installée dans les emplacements appropriés ;
- le film protecteur du refroidisseur est retiré ;
- le GPU est dans le bon emplacement et entièrement installé ;
- tous les câbles d'alimentation sont bien insérés ;
- les collecteurs de ventilateur et de pompe sont connectés.

Ces vérifications sont simples, mais elles évitent la plupart des échecs de première génération.

## Un bon de commande pratique

1. **CPU et carte mère.** Confirmez le socket, le chipset, le BIOS et le facteur de forme.
2. **Mémoire.** Confirmez la génération, la capacité, les emplacements et le QVL.
3. **GPU.** Confirmez l'objectif de performances, l'espace libre du boîtier et les connecteurs d'alimentation.
4. **PSU.** Confirmez la puissance, la sortie 12 V, les connecteurs et la longueur des câbles.
5. **Refroidisseur.** Confirmez le support du support, la hauteur, l'espace du radiateur et l'espace mémoire.
6. **Stockage.** Confirmez la longueur, l'interface, le partage de voies et la capacité du M.2.
7. **Cas.** Confirmez tous les dégagements et les en-têtes du panneau avant.
8. **Moniteur et câbles.** Confirmez les sorties, les versions et la bande passante.

## Erreurs courantes

- **Acheter de la mémoire avant de confirmer la génération de la carte mère.** DDR4 et DDR5 ne sont pas interchangeables.
- **En supposant qu'un processeur fonctionne sans mise à jour du BIOS.** Vérifiez la liste de support et la version minimale.
- **En ignorant l'épaisseur du GPU et le dégagement des câbles.** La longueur n'est pas la seule dimension.
- **Utiliser les mauvais câbles d'alimentation.** Les câbles modulaires ne sont pas universels.
- **Oublier le kit de prise du refroidisseur.** Les refroidisseurs plus anciens peuvent avoir besoin d'un nouveau support.
- **Remplir chaque emplacement M.2 sans vérifier le partage de voies.** Certains ports peuvent être désactivés.
- **En supposant qu'un boîtier supporte un radiateur car il est doté de supports de ventilateur.** L'épaisseur et le dégagement sont importants.
- **Ignorer la vérification de l'en-tête du panneau avant.** Un port de boîtier USB-C peut nécessiter un en-tête spécifique.

## Limites de ce guide

La compatibilité dépend des modèles exacts, des révisions, du micrologiciel et des SKU régionaux. Cette liste de contrôle ne peut pas confirmer qu'une combinaison spécifique fonctionnera. Consultez la documentation du fabricant pour chaque pièce, en particulier la liste de prise en charge du processeur de la carte mère, le QVL de la mémoire, les spécifications de dégagement du boîtier et la liste des câbles du bloc d'alimentation. Si une pièce est utilisée ou importée, confirmez sa révision et sa garantie avant d'acheter.
