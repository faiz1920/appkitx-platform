---
slug: how-to-choose-the-right-power-supply
lang: fr
title: "Comment choisir la bonne alimentation"
seoTitle: "Comment choisir la bonne alimentation"
description: "Puissance, connecteurs, efficacité, protections et charge transitoire : comment choisir un bloc d'alimentation sûr et stable pour votre construction."
category: "Choosing components"
tags:
  - "psu"
  - "alimentation"
  - "puissance"
  - "efficacité"
  - "sécurité"
published: 2026-11-01
updated: 2026-11-02
author: AppKitX Editorial
related:
  - how-to-check-pc-component-compatibility
  - gpu-buying-guide
  - pc-cooling-explained
references:
  - title: "Certification 80 PLUS"
    publisher: "CLEAResult"
    url: "https://www.clearesult.com/80plus/"
  - title: "Tests et certification des blocs d'alimentation Cybenetics"
    publisher: "Cybenetics"
    url: "https://www.cybenetics.com/"
  - title: "Spécifications PCI Express"
    publisher: "PCI-SIG"
    url: "https://pcisig.com/specifications"
---

L’alimentation électrique est le composant qui peut endommager tout le reste en cas de panne grave. C’est également le composant le plus souvent choisi en fonction de sa seule puissance. Un chiffre important sur la boîte ne garantit pas une tension stable, de bonnes protections ou des câbles sûrs.

Ce guide explique comment dimensionner un bloc d'alimentation, ce que signifient et ne signifient pas les indices d'efficacité, quelles protections sont importantes et comment vérifier les connecteurs et l'ajustement physique.

## Commencez par une estimation de puissance réaliste

Un bloc d'alimentation doit fournir suffisamment de puissance pour l'ensemble du système sous une charge soutenue, avec une marge pour les pics transitoires et les mises à niveau futures. Le devis doit comprendre :

- le processeur sous charge soutenue ;
- le GPU sous charge soutenue et ses pics transitoires ;
- la carte mère, la mémoire, le stockage, les ventilateurs et la pompe ;
- Périphériques USB et toutes cartes d'extension ;
- une marge pour le vieillissement et les mises à niveau futures.

Les calculateurs de puissance en ligne sont un point de départ et non une mesure précise. Ils utilisent souvent des hypothèses génériques et peuvent surestimer ou sous-estimer des composants spécifiques. Utilisez la puissance du bloc d'alimentation recommandée par le fabricant pour le GPU comme contrôle d'intégrité, puis ajoutez le reste du système.

| Type de système                                       | Gamme de blocs d'alimentation typique | Remarques                                                                             |
| ----------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------- |
| PC de bureau ou multimédia, graphique intégré         | 300 à 450 W                           | La qualité compte plus que la puissance                                               |
| PC de jeu d'entrée de gamme, GPU milieu de gamme      | 500 à 650 W                           | Vérifiez le connecteur du GPU et la puissance recommandée                             |
| PC de jeu grand public, GPU haut de gamme             | 750 à 850 W                           | Laissez une marge pour les pics transitoires                                          |
| Passionné ou poste de travail, GPU très haut de gamme | 1 000 W ou plus                       | Vérifiez les connecteurs, les caractéristiques des câbles et l'ajustement du boîtier. |

Ces gammes ne sont pas universelles. Un processeur basse consommation et un GPU économe en énergie peuvent nécessiter beaucoup moins ; un système fortement overclocké ou une station de travail avec de nombreux disques peuvent en avoir besoin de plus.

## Le rail 12 V est l'important

Les PC modernes tirent l'essentiel de leur énergie du rail 12 V, notamment du CPU et du GPU. La puissance totale d'un bloc d'alimentation est moins utile que sa **puissance nominale de sortie de 12 V** et la manière dont cette puissance est répartie sur les rails.

Vérifiez :

- la sortie continue de 12 V en ampères et en watts ;
- si le rail 12 V est simple ou divisé ;
- les valeurs nominales par connecteur pour les câbles CPU et PCIe ;
- si le bloc d'alimentation utilise des câbles indépendants ou des connecteurs en série ;
- la réponse transitoire du bloc d'alimentation et le temps d'attente dans les examens.

Un bloc d'alimentation qui annonce une puissance totale élevée mais un rail 12 V faible peut ne pas bien gérer un GPU moderne.

## Versions ATX et connecteurs GPU

ATX 3.0 a introduit le connecteur 12VHPWR et des exigences plus strictes en matière de fourniture d'énergie transitoire. ATX 3.1 a révisé ce connecteur en 12V-2x6 et ajusté certaines des exigences environnantes. Si vous achetez un nouveau bloc d'alimentation pour un GPU haut de gamme moderne, vérifiez :

- si le bloc d'alimentation est construit sur ATX 3.0 ou ATX 3.1 ;
- s'il comprend un câble natif 12V-2x6 ou un adaptateur approuvé par le fabricant ;
- la puissance nominale du câble et les exigences du GPU ;
- le dégagement du connecteur et le rayon de courbure dans votre boîtier ;
- si la documentation du bloc d'alimentation couvre votre modèle de GPU exact.

N'utilisez pas de câble provenant d'un bloc d'alimentation modulaire avec un modèle de bloc d'alimentation différent. Les câbles modulaires ne sont pas universels. Utilisez les câbles fournis avec le bloc d'alimentation et suivez les manuels du GPU et du bloc d'alimentation. Si un adaptateur est requis, utilisez celui fourni ou approuvé par le fabricant ; n'improvisez pas.

## Les évaluations d'efficacité ne sont pas des évaluations de qualité

80 PLUS et Cybenetics mesurent l'efficacité à différents niveaux de charge. Un indice d'efficacité plus élevé signifie que moins d'énergie est gaspillée sous forme de chaleur dans les conditions testées. Il ne garantit pas :

- bonne régulation de tension ;
- faible ondulation ;
- réponse transitoire rapide ;
- des protections adéquates ;
- condensateurs de haute qualité;
- un ventilateur silencieux ;
- une longue garantie.

Un bloc d’alimentation classé Or provenant d’un fabricant réputé peut être meilleur qu’un appareil classé Platine avec de mauvaises protections. Considérez l’efficacité comme un facteur, et non comme l’ensemble de la décision. Les examens indépendants qui mesurent l’ondulation, la réponse transitoire et le comportement de protection sont plus informatifs.

L'efficacité varie également en fonction de la charge. Un bloc d'alimentation est souvent plus efficace à environ 40 à 60 % de sa charge nominale. Un bloc d'alimentation massivement surdimensionné peut fonctionner en dessous de sa plage efficace au ralenti, bien que la différence soit généralement faible par rapport au reste de la consommation électrique du système.

## Des protections qui comptent

Un bon bloc d'alimentation comprend des protections contre les modes de défaillance courants :

- **OCP** — protection contre les surintensités ;
- **OVP** — protection contre les surtensions ;
- **UVP** — protection contre les sous-tensions ;
- **SCP** — protection contre les courts-circuits ;
- **OTP** — protection contre la surchauffe ;
- **OPP** — protection contre les surpuissances.

La présence d'une protection dans une fiche technique ne constitue pas une preuve de son bon fonctionnement. Les examens indépendants qui testent les protections sont plus utiles. Un bloc d'alimentation qui s'arrête en toute sécurité en cas de panne est meilleur qu'un bloc d'alimentation qui tente de continuer et endommage d'autres composants.

## Câbles modulaires, semi-modulaires et fixes

- **Entièrement modulaire :** chaque câble se détache. Gestion des câbles plus simple, mais plus de connecteurs pour s'asseoir correctement.
- **Semi-modulaire :** les câbles essentiels de la carte mère et du CPU sont fixes ; le reste se détache.
- **Corrigé :** tous les câbles sont connectés. Généralement moins cher, mais des câbles supplémentaires doivent être gérés.

La modularité n'affecte pas les performances en elle-même. Cela affecte la commodité de construction et la circulation de l’air. Vérifiez que les câbles fournis sont suffisamment longs pour votre boîtier, notamment le câble CPU EPS et les câbles GPU.

## Comportement et bruit du ventilateur

Un ventilateur de bloc d’alimentation peut être l’élément le plus bruyant d’une construction silencieuse. Vérifiez :

- si le ventilateur s'arrête à faible charge (mode semi-passif) ;
- la courbe du ventilateur et la vitesse minimale ;
- le type de roulement du ventilateur ;
- les mesures de bruit du bloc d'alimentation dans le cadre d'examens indépendants ;
- si l'entrée du ventilateur est bloquée par le boîtier ou un filtre.

Un grand ventilateur à rotation lente est souvent plus silencieux qu’un petit ventilateur à rotation rapide. Ne présumez pas qu’un indice d’efficacité plus élevé signifie une unité plus silencieuse.

## Forme physique et circulation de l'air

Vérifiez la longueur du bloc d'alimentation par rapport aux spécifications du boîtier. Les unités de plus grande puissance sont souvent plus longues et un long bloc d'alimentation peut entrer en conflit avec une cage de disque ou un espace de routage de câbles.

Vérifiez également :

- l'orientation de montage du bloc d'alimentation (ventilateur vers le haut ou vers le bas) ;
- si le boîtier est doté d'un filtre à poussière et d'un espace suffisant sous le bloc d'alimentation ;
- le sens de sortie du câble et l'espace derrière le plateau de la carte mère ;
- la distance par rapport aux connecteurs d'alimentation du GPU et du CPU.

Un bloc d'alimentation qui s'adapte mais bloque le flux d'air ou force des courbures brusques des câbles peut causer des problèmes.

## Vieillissement, température et déclassement

La puissance maximale d'un bloc d'alimentation est généralement évaluée à une température spécifique, souvent 40 °C ou 50 °C. Dans un cas chaud, sa puissance disponible peut être inférieure. Les condensateurs vieillissants réduisent également les performances au fil du temps. Laisser de la marge permet au bloc d’alimentation de fonctionner plus frais et de durer plus longtemps.

Si vous vivez dans un climat chaud ou si la circulation de l'air est médiocre, choisissez un bloc d'alimentation avec un indice conservateur et un bon comportement thermique. Ne faites pas fonctionner un bloc d’alimentation à son maximum en continu.

## Un processus de sélection pratique

1. **Estimez la charge soutenue et transitoire du système.** Utilisez les spécifications des composants et les examens indépendants.
2. **Choisissez une puissance avec une marge.** Généralement 20 à 30 % au-dessus de la charge soutenue estimée, davantage pour les GPU haut de gamme.
3. **Vérifiez la sortie 12 V et les valeurs nominales des connecteurs.** Confirmez que les câbles CPU et GPU peuvent fournir l'alimentation requise.
4. **Vérifiez le type de connecteur GPU.** Utilisez le câble natif approprié ou l'adaptateur approuvé.
5. **Vérifiez les protections et les examens indépendants.** Recherchez les OCP, OVP, UVP, SCP, OTP et de bons résultats d'ondulation/transitoire.
6. **Vérifiez l'efficacité et le bruit.** Utilisez 80 PLUS/Cybenetics comme un facteur, pas le seul.
7. **Vérifiez l'ajustement physique et la longueur des câbles.** Confirmez que le bloc d'alimentation s'adapte au boîtier et atteint les connecteurs.
8. **Vérifiez la garantie et le vendeur.** Achetez auprès d'un vendeur réputé et confirmez la garantie régionale.

Le calculateur de pourcentage peut aider à comparer le budget du bloc d'alimentation, mais il ne peut pas vous dire si l'unité est sûre.

## Erreurs courantes

- **Acheter uniquement en watts.** Une puissance élevée ne garantit pas la qualité.
- **Utilisation d'un bloc d'alimentation sans nom avec des composants coûteux.** Une panne peut endommager l'ensemble du système.
- **Réutilisation de câbles modulaires provenant d'un autre bloc d'alimentation.** Les brochages ne sont pas universels.
- **Ignorer les pics transitoires.** Les GPU modernes peuvent atteindre des pics bien supérieurs à leur note soutenue.
- **Utilisation d'un câble GPU connecté en série au-delà de sa capacité nominale.** Utilisez des câbles séparés si nécessaire.
- **Surdimensionnement sans vérifier l'ajustement.** Un bloc d'alimentation long peut ne pas s'adapter au boîtier.
- **En supposant que 80 PLUS Platinum signifie silencieux ou fiable.** L'efficacité n'est qu'une propriété.

## Limites de ce guide

Les exigences en matière d'alimentation varient selon le composant, la charge de travail, le micrologiciel et l'overclocking. Les puissances recommandées par le fabricant sont des points de départ prudents et non des mesures de votre système spécifique. Ce guide ne recommande pas de bloc d'alimentation spécifique. Vérifiez les examens indépendants, la documentation exacte du GPU et du CPU, ainsi que les caractéristiques des connecteurs et des câbles du bloc d'alimentation avant d'acheter.
