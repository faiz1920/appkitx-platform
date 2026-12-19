---
slug: pc-cooling-explained
lang: fr
title: "Le refroidissement des PC expliqué : refroidissement par air ou refroidissement par liquide"
seoTitle: "Refroidissement PC expliqué : refroidissement par air ou par liquide"
description: "Comment fonctionne le refroidissement du processeur et du boîtier, quand le refroidissement par air ou liquide est judicieux, et quels dégagements et compromis en matière de bruit vérifier."
category: "Choosing components"
tags:
  - "refroidissement"
  - "refroidisseur de processeur"
  - "flux d'air"
  - "aio"
  - "bruit"
published: 2026-11-01
updated: 2026-11-01
author: AppKitX Editorial
related:
  - how-to-check-pc-component-compatibility
  - how-to-choose-a-cpu
  - a-practical-guide-to-building-your-first-desktop-pc
references:
  - title: "Processeurs Intel Core"
    publisher: "Intel"
    url: "https://www.intel.com/content/www/us/en/products/details/processors/core.html"
  - title: "Processeurs de bureau AMD Ryzen"
    publisher: "AMD"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen.html"
  - title: "Spécifications PCI Express"
    publisher: "PCI-SIG"
    url: "https://pcisig.com/specifications"
---

Le refroidissement n’est pas une décision composée d’un seul composant. Le refroidisseur du processeur, les ventilateurs du boîtier, le chemin du flux d'air, la température ambiante et la chaleur produite par le GPU interagissent tous. Un refroidisseur qui fonctionne bien sur un banc d'essai peut avoir des difficultés dans un boîtier fermé avec une mauvaise admission, et un gros radiateur peut être gaspillé si le boîtier ne peut pas lui fournir de l'air frais.

Ce guide explique les principes, compare le refroidissement par air et par liquide et répertorie les dégagements et les compromis à vérifier avant d'acheter.

## Comment la chaleur quitte le système

Le processeur génère de la chaleur, qui se déplace vers la base du refroidisseur puis dans l'air ou le liquide. Le refroidisseur transfère cette chaleur à l’air ambiant et les ventilateurs du boîtier évacuent l’air chauffé du boîtier. Si le boîtier ne peut pas évacuer la chaleur, la température interne augmente et chaque composant devient plus chaud.

La chaîne est aussi bonne que son maillon le plus faible :

1. **CPU vers refroidisseur :** pression de contact, pâte thermique et plaque ou base froide.
2. **Refroidisseur à air :** surface du dissipateur thermique, débit d'air du ventilateur et taille du radiateur.
3. **Air vers l'extérieur :** admission du boîtier, échappement, filtres et dégagement.

Un meilleur refroidisseur de processeur ne peut pas réparer un boîtier sans flux d'air. Un plus grand nombre de ventilateurs de boîtier ne peuvent pas réparer un refroidisseur qui n'est pas monté correctement.

## Le TDP n'est pas un indice de refroidissement standardisé

Les fabricants de processeurs et de refroidisseurs utilisent le « TDP » (puissance de conception thermique) de différentes manières. Le TDP d'un processeur peut décrire un objectif de puissance nominale, et non la production de chaleur maximale soutenue. L'affirmation d'un refroidisseur « prend en charge 250 W » peut être basée sur une vitesse de ventilateur, une température ambiante et une configuration de test spécifiques.

Ne faites pas correspondre deux numéros TDP et supposez que le refroidisseur est adéquat. Consultez les examens indépendants qui mesurent la température et le bruit avec un processeur et une charge de travail comparables. Recherchez :

- le processeur utilisé dans le test ;
- la limite de puissance et la charge de travail ;
- la température ambiante ;
- la vitesse du ventilateur et le niveau sonore ;
- si le test était sur banc ouvert ou dans un cas.

Un refroidisseur adapté à un processeur à faible consommation peut être marginal pour un processeur à nombre de cœurs élevé soumis à une charge soutenue.

## Refroidissement par air

Les refroidisseurs d'air utilisent un dissipateur thermique et un ou plusieurs ventilateurs. Ils sont simples, fiables et souvent moins chers que les refroidisseurs de liquide. Un bon refroidisseur tour peut gérer une large gamme de processeurs.

Points forts :

- aucune pompe ne tombe en panne ;
- généralement un coût inférieur ;
- facile à installer et à entretenir ;
- aucun risque de fuite de liquide ;
- longue durée de vie si le ventilateur est remplaçable.

Compromis :

- les grandes tours peuvent bloquer la mémoire ou le panneau latéral du boîtier ;
- la hauteur libre est importante ;
- la chaleur est évacuée dans le boîtier, donc le flux d'air du boîtier est important ;
- les processeurs très haut de gamme peuvent nécessiter un refroidisseur plus grand ou une approche différente ;
- le bruit du ventilateur dépend du ventilateur et de la courbe du ventilateur.

Vérifiez la hauteur du refroidisseur, l'espace mémoire, le montage du support et s'il comprend le bon support. Certains refroidisseurs nécessitent un kit de montage séparé pour les prises plus récentes.

## Refroidissement liquide

Les refroidisseurs de liquide tout-en-un (AIO) utilisent une pompe, des tubes, une plaque froide et un radiateur. Les boucles personnalisées utilisent des composants distincts et nécessitent plus de maintenance.

Points forts :

- le radiateur peut être monté loin du socket du processeur, ce qui est utile dans certains petits cas ;
- les grands radiateurs peuvent supporter des charges thermiques élevées ;
- la zone CPU peut être moins encombrée ;
- certaines versions préfèrent l'apparence.

Compromis :

- la pompe est un élément d'usure et peut tomber en panne ;
- une fuite peut endommager les composants, même si les pannes sont rares ;
- les radiateurs ont besoin d’espace et de circulation d’air ;
- la pompe et les ventilateurs ajoutent du bruit ;
- l'installation est plus complexe ;
- le radiateur a toujours besoin d'air frais, donc le débit d'air est important.

Vérifiez la taille du radiateur et les emplacements de montage, la longueur et la flexibilité des tubes, l'orientation de la pompe et si le boîtier prend en charge le radiateur et les ventilateurs. Un radiateur de 360 ​​mm nécessite trois supports de ventilateur de 120 mm et un espace libre suffisant ; ce n'est pas automatiquement mieux qu'un bon radiateur de 240 mm dans un boîtier qui ne peut pas fournir de flux d'air.

## Taille du radiateur et configuration du ventilateur

Un radiateur plus grand a une plus grande surface et peut dissiper plus de chaleur à une vitesse de ventilateur donnée, mais l'avantage dépend de la charge thermique et du débit d'air. Un radiateur de 360 ​​mm équipé de ventilateurs à basse vitesse peut fonctionner de la même manière qu'un radiateur de 280 mm doté de bons ventilateurs, et les deux peuvent être limités par l'admission du boîtier.

Considérez :

- **Épaisseur du radiateur :** les radiateurs plus épais nécessitent plus de pression statique et d'espace.
- **Type de ventilateur :** les ventilateurs à pression statique sont généralement meilleurs pour les radiateurs ; les ventilateurs à circulation d'air sont meilleurs pour la ventilation des boîtiers ouverts.
- **Push vs pull vs push-pull :** le push-pull peut améliorer les performances mais ajoute de l'épaisseur et du bruit.
- **Emplacement de montage :** l'admission avant, l'échappement supérieur ou le montage latéral modifient le chemin du flux d'air.
- **Bulles d'air :** montez la pompe sous le haut du radiateur ou suivez les instructions du fabricant pour éviter l'air emprisonné.

## Débit d'air et pression du boîtier

Le débit d'air du boîtier détermine la rapidité avec laquelle l'air chaud quitte le système.

- **Pression positive :** plus d'admission que d'échappement. Aide à réduire la pénétration de poussière à travers les espaces non filtrés, mais peut expulser l'air chaud à travers les espaces.
- **Pression négative :** plus d'échappement que d'admission. Peut aspirer la poussière à travers des ouvertures non filtrées.
- **Équilibré :** admission et échappement à peu près égaux. C'est souvent un bon point de départ.

Utilisez des prises d'air filtrées lorsque cela est possible et nettoyez les filtres régulièrement. Un panneau avant restrictif ou une façade en verre solide peuvent affamer les ventilateurs. Vérifiez les examens qui mesurent le débit d’air et la température dans le cas réel.

La chaleur du GPU est un facteur majeur. Un GPU haut de gamme peut déverser des centaines de watts dans le boîtier. Assurez-vous que l’air d’admission atteint le GPU et que l’échappement peut sortir. Dans les petits cas, un GPU de type ventilateur ou un panneau latéral bien ventilé peut être plus important que le refroidisseur du processeur.

## Bruit, courbes de ventilateur et température ambiante

Le bruit est subjectif, mais les principaux facteurs sont la vitesse du ventilateur, le type de roulement, les turbulences et le bruit de la pompe. Un refroidisseur plus grand peut faire fonctionner ses ventilateurs plus lentement pour la même température, ce qui le rend souvent plus silencieux.

Vérifiez :

- la courbe du ventilateur dans le BIOS ou le logiciel de la carte mère ;
- si les ventilateurs s'arrêtent à faible charge ;
- la vitesse de la pompe et si elle est réglable ;
- les panneaux insonorisants ou grillagés du boîtier ;
- la température ambiante dans votre pièce.

Un refroidisseur testé à une température ambiante de 20 °C peut fonctionner différemment à 30 °C. Si votre pièce est chaude, laissez plus de marge thermique.

## Montage, collage et contact

La qualité de l’installation compte autant que le refroidisseur.

- Utilisez le support de douille et les entretoises appropriés.
- Serrez les vis selon le schéma recommandé et ne serrez pas trop.
- Appliquez une quantité raisonnable de pâte thermique ; trop peu ou trop peut nuire aux températures.
- Retirez le film protecteur de la plaque froide avant le montage.
- Vérifiez que le refroidisseur est bien en place et ne bouge pas.
- Connectez correctement les collecteurs du ventilateur et de la pompe.
- Réglez la pompe à une vitesse appropriée ; certaines pompes ne doivent pas fonctionner à un régime très bas.

Si les températures sont étonnamment élevées, vérifiez le support avant d'acheter un nouveau refroidisseur.

## Un processus de sélection pratique

1. **Identifiez la production de chaleur soutenue du processeur.** Utilisez les avis, pas seulement le TDP.
2. **Vérifiez les dégagements du refroidisseur et du radiateur du boîtier.** Hauteur, longueur, épaisseur et espace mémoire.
3. **Choisissez de l'air ou du liquide en fonction du cas et du budget.** L'air est plus simple ; le liquide peut aider dans certaines mises en page.
4. **Vérifiez le kit de montage du socket.** Confirmez la prise en charge de votre socket et de votre révision exacts.
5. **Vérifiez les connecteurs du ventilateur et de la pompe.** Assurez-vous que la carte dispose de suffisamment de connecteurs et d'un contrôle approprié.
6. **Planifiez le chemin du flux d'air.** Admission, échappement, filtres et chaleur du GPU.
7. **Vérifiez les attentes en matière de bruit.** Recherchez des avis avec des vitesses de ventilateur et une température ambiante comparables.
8. **Installez soigneusement et testez.** Surveillez les températures sous une charge soutenue et ajustez la courbe du ventilateur.

## Erreurs courantes

- **Numéros TDP correspondants.** Ils ne sont pas standardisés.
- **Acheter un grand radiateur sans vérifier le dégagement du boîtier.** Le radiateur et les ventilateurs peuvent être plus épais que prévu.
- **Ignorer la hauteur de la mémoire.** Un grand refroidisseur d'air peut bloquer une mémoire élevée.
- **Oublier le film protecteur.** C'est une cause fréquente de températures élevées.
- **Utilisation du mauvais connecteur de ventilateur.** Les connecteurs de pompe et de ventilateur peuvent avoir des valeurs nominales différentes.
- **Affamer le radiateur avec de l'air chaud du boîtier.** Un radiateur avant peut faire recirculer la chaleur du GPU.
- **Régler les ventilateurs de manière trop agressive.** Une courbe plus silencieuse fonctionne souvent presque aussi bien.

## Limites de ce guide

Les performances de refroidissement dépendent du système. Le même refroidisseur peut se comporter différemment avec un processeur, un boîtier, une température ambiante, une courbe de ventilateur et un GPU différents. Ce guide ne recommande pas de refroidisseur spécifique. Vérifiez les avis indépendants avec une configuration comparable, les spécifications de dégagement du boîtier et la documentation de montage du refroidisseur avant d'acheter.
