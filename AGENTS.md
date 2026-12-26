# Portfolio — règles de design

- Privilégier un minimalisme éditorial inspiré d’Apple : hiérarchie typographique nette, surfaces blanches ou gris clair, contenu concis et visuels forts. Préserver la palette et la typographie du portfolio ; ne pas recopier une page Apple.
- Une section = une idée principale. Supprimer le texte redondant, les cadres et les contrôles décoratifs.
- Ne pas ajouter un bouton pause à chaque animation. Préférer les interactions déclenchées volontairement et les mouvements narratifs uniques, sans entrée générique en fondu au scroll ni mouvement permanent. Respecter `prefers-reduced-motion`. Si un défilement continu ne peut se passer d’un contrôle d’arrêt accessible, éviter le défilement automatique plutôt que masquer ce contrôle.
- Carrousels : éviter les flèches systématiques ; privilégier le balayage tactile ou le défilement naturel. Si des flèches sont utiles ou demandées, utiliser des chevrons discrets, sans libellé superflu, et garantir une navigation clavier accessible. Pas de carrousel quand tous les éléments peuvent être présentés directement.
- Vérifier le résultat visuellement sur ordinateur et mobile avant livraison.
- Ne jamais écrire les textes visibles du portfolio sous la forme « X : Y », « X - Y », « X – Y » ou « X — Y ». Éviter les deux-points et les tirets utilisés comme séparateurs de phrases, y compris dans les titres, slogans, descriptions et légendes. Préférer une phrase naturelle, concise et fluide, ou deux phrases distinctes. Conserver les caractères indispensables aux noms propres, URLs et éléments techniques.

## Anti-slop visuel et éditorial

- Ne pas placer systématiquement un petit label (eyebrow) au-dessus de chaque titre. Le réserver aux cas où il apporte une information utile et distincte du titre.
- Éviter les cartes imbriquées dans d’autres cartes. Utiliser une hiérarchie claire et des surfaces simples, sans empilement de cadres.
- Ne pas utiliser une police serif fantaisie simplement pour décorer. Choisir la typographie pour sa lisibilité, sa cohérence avec l’identité et sa fonction.
- Éviter les polices façon machine à écrire et les animations de frappe (typing) sans raison fonctionnelle ou narrative.
- Ne pas écraser artificiellement l’espacement des lettres (letter-spacing) pour donner un effet de style. Préserver la lisibilité et l’équilibre typographique.
- Bannir les mots creux comme « seamless » lorsqu’ils remplacent un fait concret. Décrire précisément l’action, le fonctionnement ou le bénéfice réel, sans promesse vague.

## Rédaction naturelle, anti-slop

- Bannir le tiret cadratin (—) dans les textes visibles, même pour une incise. Éviter aussi les tirets demi-cadratins (–) et les traits d’union utilisés comme séparateurs de phrases. Réserver les traits d’union aux usages orthographiques ou techniques légitimes.
- Éviter le chiasme de façade, notamment les phrases en miroir qui échangent les mêmes mots pour créer un effet de slogan. Dire directement ce que l’on veut exprimer.
- Éviter le tricolon artificiel, c’est-à-dire trois mots ou segments simplement juxtaposés pour donner du rythme. Relier les éléments par une conjonction ou une phrase qui explique leur rapport. Les listes techniques et les énumérations factuelles restent possibles quand elles sont utiles.
- Éviter la parataxe mécanique, l’enchaînement de phrases courtes sans lien explicite. Exprimer les liens de cause, de conséquence ou de chronologie quand ils sont nécessaires.
- Éviter les participes présents en fin de phrase qui servent de conclusion artificielle (« …, montrant que… »). Employer une proposition complète avec un lien logique explicite. Un gérondif naturel reste possible.
- Éviter le parallélisme négatif du type « Ce n’est pas juste X, c’est Y » ou « pas X, mais Y ». Énoncer le fait concret ou le bénéfice attendu, sans contraste artificiel.
- Relire tous les textes visibles d’une page et ses contenus secondaires (fiches, légendes, métadonnées et libellés accessibles). Privilégier des phrases simples et liées entre elles ; conserver les faits et les termes techniques. Ne pas inventer de résultats ni de chiffres pour donner du poids à un texte.

## Audit anti-slop renforcé

Éviter systématiquement ces 20 signes de design ou de rédaction génériques.

1. Une flèche sur chaque bouton. Garder les chevrons seulement lorsqu’ils indiquent une direction ou une navigation utile.
2. Les petits points utilisés comme séparateurs entre les mots. Employer des phrases reliées, des virgules ou une structure claire.
3. Les eyebrows systématiques au-dessus des titres.
4. Les fonds crème décoratifs. Préférer les surfaces blanches ou gris neutre et les couleurs propres à l’identité.
5. Le mot isolé en italique dans un titre pour faire un effet.
6. Les icônes étincelles, notamment les symboles génériques pour l’IA.
7. Tout enfermer dans des cartes. Les surfaces structurées restent possibles pour une vraie interface fonctionnelle.
8. Le mot « quiet » employé comme formule marketing creuse.
9. Les sections numérotées pour la décoration.
10. Le point vert qui pulse. Un état réel peut être indiqué de façon statique et explicite.
11. Le halo flou décoratif derrière le hero.
12. La police Instrument Serif et les serifs ornementales.
13. Les bordures gauches colorées décoratives. Utiliser une couleur de statut cohérente et un libellé lorsque c’est fonctionnel.
14. Trois cartes avec icônes alignées par automatisme.
15. Les pastilles décoratives au-dessus des titres.
16. Le mot « real » comme adjectif publicitaire creux.
17. Les chiffres, métriques, résultats ou témoignages inventés. Identifier clairement les données fictives des démonstrations.
18. Les phrases artificiellement tronquées en deux mots. Les libellés de commande et titres de rôle restent concis.
19. Les sections qui apparaissent systématiquement en fondu au scroll. Elles doivent être immédiatement visibles. Privilégier une interaction utile, une transition déclenchée volontairement ou une animation narrative unique.
20. Le dithering, le grain, le bruit ou les pixels utilisés uniquement comme décoration.

### Divulgation progressive

- Réduire chaque section à son titre utile, son visuel ou démonstration et, si nécessaire, une seule action. Supprimer les sous-titres, explications et CTA répétés.
- Proposer les informations secondaires dans un dialogue natif accessible, une fiche dépliable ou une interaction directe. Permettre l’ouverture au clic, au clavier et au tactile, et la fermeture par Échap avec retour du focus. Ne pas réserver une information indispensable au survol seul.
- Les contrôles, résultats, messages d’erreur, mentions de données fictives, consignes d’utilisation et informations légales nécessaires restent visibles au moment utile. Ne jamais cacher un fait important pour faire joli.
- Auditer toutes les pages et les états des interactions sur ordinateur et mobile, y compris les détails ouverts et le thème sombre. Préserver les fonctionnalités, les données et le contenu vrai.

Pour les modifications et audits visuels, appliquer le skill `.agents/skills/anti-slop-web-design/SKILL.md`.
