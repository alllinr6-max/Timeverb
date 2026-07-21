// TimeVerb — full conjugation data
// Each verb: infinitive, English gloss, conjugations per tense across all 6 persons,
// and 3 example sentences (present tense, to keep grammar simple/consistent for learners).
const VERBS = [
  {
    inf: "être", en: "to be",
    past:    ["j'ai été", "tu as été", "il/elle/on a été", "nous avons été", "vous avez été", "ils/elles ont été"],
    present: ["je suis", "tu es", "il/elle/on est", "nous sommes", "vous êtes", "ils/elles sont"],
    futur:   ["je serai", "tu seras", "il/elle/on sera", "nous serons", "vous serez", "ils/elles seront"],
    examples: [
      "Je suis étudiant à Paris.",
      "Elle est très gentille avec tout le monde.",
      "Nous sommes prêts pour l'examen."
    ]
  },
  {
    inf: "avoir", en: "to have",
    past:    ["j'ai eu", "tu as eu", "il/elle/on a eu", "nous avons eu", "vous avez eu", "ils/elles ont eu"],
    present: ["j'ai", "tu as", "il/elle/on a", "nous avons", "vous avez", "ils/elles ont"],
    futur:   ["j'aurai", "tu auras", "il/elle/on aura", "nous aurons", "vous aurez", "ils/elles auront"],
    examples: [
      "J'ai deux frères et une sœur.",
      "Tu as raison, c'est une bonne idée.",
      "Ils ont beaucoup de travail cette semaine."
    ]
  },
  {
    inf: "faire", en: "to do / make",
    past:    ["j'ai fait", "tu as fait", "il/elle/on a fait", "nous avons fait", "vous avez fait", "ils/elles ont fait"],
    present: ["je fais", "tu fais", "il/elle/on fait", "nous faisons", "vous faites", "ils/elles font"],
    futur:   ["je ferai", "tu feras", "il/elle/on fera", "nous ferons", "vous ferez", "ils/elles feront"],
    examples: [
      "Je fais mes devoirs après le dîner.",
      "Qu'est-ce que tu fais ce week-end ?",
      "Nous faisons du sport tous les matins."
    ]
  },
  {
    inf: "dire", en: "to say",
    past:    ["j'ai dit", "tu as dit", "il/elle/on a dit", "nous avons dit", "vous avez dit", "ils/elles ont dit"],
    present: ["je dis", "tu dis", "il/elle/on dit", "nous disons", "vous dites", "ils/elles disent"],
    futur:   ["je dirai", "tu diras", "il/elle/on dira", "nous dirons", "vous direz", "ils/elles diront"],
    examples: [
      "Je dis toujours la vérité.",
      "Elle dit bonjour à ses voisins chaque matin.",
      "Vous dites que c'est urgent."
    ]
  },
  {
    inf: "prendre", en: "to take",
    past:    ["j'ai pris", "tu as pris", "il/elle/on a pris", "nous avons pris", "vous avez pris", "ils/elles ont pris"],
    present: ["je prends", "tu prends", "il/elle/on prend", "nous prenons", "vous prenez", "ils/elles prennent"],
    futur:   ["je prendrai", "tu prendras", "il/elle/on prendra", "nous prendrons", "vous prendrez", "ils/elles prendront"],
    examples: [
      "Je prends le bus tous les jours.",
      "Tu prends un café ou un thé ?",
      "Nous prenons nos vacances en août."
    ]
  },
  {
    inf: "voir", en: "to see",
    past:    ["j'ai vu", "tu as vu", "il/elle/on a vu", "nous avons vu", "vous avez vu", "ils/elles ont vu"],
    present: ["je vois", "tu vois", "il/elle/on voit", "nous voyons", "vous voyez", "ils/elles voient"],
    futur:   ["je verrai", "tu verras", "il/elle/on verra", "nous verrons", "vous verrez", "ils/elles verront"],
    examples: [
      "Je vois la mer depuis ma fenêtre.",
      "Tu vois ce que je veux dire ?",
      "Nous voyons nos amis ce soir."
    ]
  },
  {
    inf: "aimer", en: "to like / love",
    past:    ["j'ai aimé", "tu as aimé", "il/elle/on a aimé", "nous avons aimé", "vous avez aimé", "ils/elles ont aimé"],
    present: ["j'aime", "tu aimes", "il/elle/on aime", "nous aimons", "vous aimez", "ils/elles aiment"],
    futur:   ["j'aimerai", "tu aimeras", "il/elle/on aimera", "nous aimerons", "vous aimerez", "ils/elles aimeront"],
    examples: [
      "J'aime beaucoup la musique classique.",
      "Elle aime voyager pendant l'été.",
      "Nous aimons ce restaurant italien."
    ]
  },
  {
    inf: "mettre", en: "to put",
    past:    ["j'ai mis", "tu as mis", "il/elle/on a mis", "nous avons mis", "vous avez mis", "ils/elles ont mis"],
    present: ["je mets", "tu mets", "il/elle/on met", "nous mettons", "vous mettez", "ils/elles mettent"],
    futur:   ["je mettrai", "tu mettras", "il/elle/on mettra", "nous mettrons", "vous mettrez", "ils/elles mettront"],
    examples: [
      "Je mets mon manteau avant de sortir.",
      "Tu mets la table pour le dîner ?",
      "Ils mettent leurs livres dans le sac."
    ]
  },
  {
    inf: "pouvoir", en: "to be able to",
    past:    ["j'ai pu", "tu as pu", "il/elle/on a pu", "nous avons pu", "vous avez pu", "ils/elles ont pu"],
    present: ["je peux", "tu peux", "il/elle/on peut", "nous pouvons", "vous pouvez", "ils/elles peuvent"],
    futur:   ["je pourrai", "tu pourras", "il/elle/on pourra", "nous pourrons", "vous pourrez", "ils/elles pourront"],
    examples: [
      "Je peux t'aider avec ce projet.",
      "Est-ce que tu peux venir demain ?",
      "Nous pouvons parler plus tard."
    ]
  },
  {
    inf: "vouloir", en: "to want",
    past:    ["j'ai voulu", "tu as voulu", "il/elle/on a voulu", "nous avons voulu", "vous avez voulu", "ils/elles ont voulu"],
    present: ["je veux", "tu veux", "il/elle/on veut", "nous voulons", "vous voulez", "ils/elles veulent"],
    futur:   ["je voudrai", "tu voudras", "il/elle/on voudra", "nous voudrons", "vous voudrez", "ils/elles voudront"],
    examples: [
      "Je veux apprendre le français rapidement.",
      "Elle veut visiter le Japon un jour.",
      "Vous voulez un peu plus de temps ?"
    ]
  },
  {
    inf: "donner", en: "to give",
    past:    ["j'ai donné", "tu as donné", "il/elle/on a donné", "nous avons donné", "vous avez donné", "ils/elles ont donné"],
    present: ["je donne", "tu donnes", "il/elle/on donne", "nous donnons", "vous donnez", "ils/elles donnent"],
    futur:   ["je donnerai", "tu donneras", "il/elle/on donnera", "nous donnerons", "vous donnerez", "ils/elles donneront"],
    examples: [
      "Je donne des cours de français en ligne.",
      "Tu donnes toujours de bons conseils.",
      "Nous donnons de l'argent à une association."
    ]
  },
  {
    inf: "trouver", en: "to find",
    past:    ["j'ai trouvé", "tu as trouvé", "il/elle/on a trouvé", "nous avons trouvé", "vous avez trouvé", "ils/elles ont trouvé"],
    present: ["je trouve", "tu trouves", "il/elle/on trouve", "nous trouvons", "vous trouvez", "ils/elles trouvent"],
    futur:   ["je trouverai", "tu trouveras", "il/elle/on trouvera", "nous trouverons", "vous trouverez", "ils/elles trouveront"],
    examples: [
      "Je trouve ce livre très intéressant.",
      "Tu trouves toujours une solution.",
      "Nous trouvons un appartement près du centre."
    ]
  },
  {
    inf: "essayer", en: "to try",
    past:    ["j'ai essayé", "tu as essayé", "il/elle/on a essayé", "nous avons essayé", "vous avez essayé", "ils/elles ont essayé"],
    present: ["j'essaie", "tu essaies", "il/elle/on essaie", "nous essayons", "vous essayez", "ils/elles essaient"],
    futur:   ["j'essaierai", "tu essaieras", "il/elle/on essaiera", "nous essaierons", "vous essaierez", "ils/elles essaieront"],
    examples: [
      "J'essaie de manger plus sainement.",
      "Elle essaie un nouveau logiciel au travail.",
      "Nous essayons de comprendre la leçon."
    ]
  },
  {
    inf: "devoir", en: "to have to / owe",
    past:    ["j'ai dû", "tu as dû", "il/elle/on a dû", "nous avons dû", "vous avez dû", "ils/elles ont dû"],
    present: ["je dois", "tu dois", "il/elle/on doit", "nous devons", "vous devez", "ils/elles doivent"],
    futur:   ["je devrai", "tu devras", "il/elle/on devra", "nous devrons", "vous devrez", "ils/elles devront"],
    examples: [
      "Je dois finir ce rapport avant midi.",
      "Tu dois te reposer un peu.",
      "Ils doivent partir tôt demain matin."
    ]
  },
  {
    inf: "penser", en: "to think",
    past:    ["j'ai pensé", "tu as pensé", "il/elle/on a pensé", "nous avons pensé", "vous avez pensé", "ils/elles ont pensé"],
    present: ["je pense", "tu penses", "il/elle/on pense", "nous pensons", "vous pensez", "ils/elles pensent"],
    futur:   ["je penserai", "tu penseras", "il/elle/on pensera", "nous penserons", "vous penserez", "ils/elles penseront"],
    examples: [
      "Je pense souvent à mes vacances passées.",
      "Elle pense que c'est une bonne idée.",
      "Nous pensons à toi en ce moment difficile."
    ]
  },
  {
    inf: "aller", en: "to go",
    past:    ["je suis allé(e)", "tu es allé(e)", "il/elle/on est allé(e)", "nous sommes allé(e)s", "vous êtes allé(e)(s)", "ils/elles sont allé(e)s"],
    present: ["je vais", "tu vas", "il/elle/on va", "nous allons", "vous allez", "ils/elles vont"],
    futur:   ["j'irai", "tu iras", "il/elle/on ira", "nous irons", "vous irez", "ils/elles iront"],
    examples: [
      "Je vais au marché le samedi matin.",
      "Tu vas bien aujourd'hui ?",
      "Nous allons à la plage cet été."
    ]
  },
  {
    inf: "venir", en: "to come",
    past:    ["je suis venu(e)", "tu es venu(e)", "il/elle/on est venu(e)", "nous sommes venu(e)s", "vous êtes venu(e)(s)", "ils/elles sont venu(e)s"],
    present: ["je viens", "tu viens", "il/elle/on vient", "nous venons", "vous venez", "ils/elles viennent"],
    futur:   ["je viendrai", "tu viendras", "il/elle/on viendra", "nous viendrons", "vous viendrez", "ils/elles viendront"],
    examples: [
      "Je viens de Marseille, dans le sud.",
      "Tu viens avec nous ce soir ?",
      "Ils viennent nous rendre visite dimanche."
    ]
  },
  {
    inf: "savoir", en: "to know",
    past:    ["j'ai su", "tu as su", "il/elle/on a su", "nous avons su", "vous avez su", "ils/elles ont su"],
    present: ["je sais", "tu sais", "il/elle/on sait", "nous savons", "vous savez", "ils/elles savent"],
    futur:   ["je saurai", "tu sauras", "il/elle/on saura", "nous saurons", "vous saurez", "ils/elles sauront"],
    examples: [
      "Je sais parler trois langues.",
      "Tu sais où sont mes clés ?",
      "Nous savons que c'est difficile."
    ]
  },
  {
    inf: "parler", en: "to speak",
    past:    ["j'ai parlé", "tu as parlé", "il/elle/on a parlé", "nous avons parlé", "vous avez parlé", "ils/elles ont parlé"],
    present: ["je parle", "tu parles", "il/elle/on parle", "nous parlons", "vous parlez", "ils/elles parlent"],
    futur:   ["je parlerai", "tu parleras", "il/elle/on parlera", "nous parlerons", "vous parlerez", "ils/elles parleront"],
    examples: [
      "Je parle français depuis deux ans.",
      "Elle parle très vite quand elle est nerveuse.",
      "Nous parlons de politique après le dîner."
    ]
  },
  {
    inf: "regarder", en: "to watch / look",
    past:    ["j'ai regardé", "tu as regardé", "il/elle/on a regardé", "nous avons regardé", "vous avez regardé", "ils/elles ont regardé"],
    present: ["je regarde", "tu regardes", "il/elle/on regarde", "nous regardons", "vous regardez", "ils/elles regardent"],
    futur:   ["je regarderai", "tu regarderas", "il/elle/on regardera", "nous regarderons", "vous regarderez", "ils/elles regarderont"],
    examples: [
      "Je regarde un film chaque vendredi soir.",
      "Tu regardes trop la télévision.",
      "Nous regardons les étoiles depuis le toit."
    ]
  },
  {
    inf: "manger", en: "to eat",
    past:    ["j'ai mangé", "tu as mangé", "il/elle/on a mangé", "nous avons mangé", "vous avez mangé", "ils/elles ont mangé"],
    present: ["je mange", "tu manges", "il/elle/on mange", "nous mangeons", "vous mangez", "ils/elles mangent"],
    futur:   ["je mangerai", "tu mangeras", "il/elle/on mangera", "nous mangerons", "vous mangerez", "ils/elles mangeront"],
    examples: [
      "Je mange des fruits tous les matins.",
      "Tu manges avec nous ce midi ?",
      "Ils mangent souvent au restaurant."
    ]
  },
  {
    inf: "boire", en: "to drink",
    past:    ["j'ai bu", "tu as bu", "il/elle/on a bu", "nous avons bu", "vous avez bu", "ils/elles ont bu"],
    present: ["je bois", "tu bois", "il/elle/on boit", "nous buvons", "vous buvez", "ils/elles boivent"],
    futur:   ["je boirai", "tu boiras", "il/elle/on boira", "nous boirons", "vous boirez", "ils/elles boiront"],
    examples: [
      "Je bois un café chaque matin.",
      "Tu bois assez d'eau aujourd'hui ?",
      "Nous buvons du thé après le repas."
    ]
  },
  {
    inf: "écrire", en: "to write",
    past:    ["j'ai écrit", "tu as écrit", "il/elle/on a écrit", "nous avons écrit", "vous avez écrit", "ils/elles ont écrit"],
    present: ["j'écris", "tu écris", "il/elle/on écrit", "nous écrivons", "vous écrivez", "ils/elles écrivent"],
    futur:   ["j'écrirai", "tu écriras", "il/elle/on écrira", "nous écrirons", "vous écrirez", "ils/elles écriront"],
    examples: [
      "J'écris une lettre à ma grand-mère.",
      "Elle écrit un roman depuis un an.",
      "Nous écrivons nos idées sur ce tableau."
    ]
  },
  {
    inf: "lire", en: "to read",
    past:    ["j'ai lu", "tu as lu", "il/elle/on a lu", "nous avons lu", "vous avez lu", "ils/elles ont lu"],
    present: ["je lis", "tu lis", "il/elle/on lit", "nous lisons", "vous lisez", "ils/elles lisent"],
    futur:   ["je lirai", "tu liras", "il/elle/on lira", "nous lirons", "vous lirez", "ils/elles liront"],
    examples: [
      "Je lis un livre avant de dormir.",
      "Tu lis le journal chaque jour ?",
      "Nous lisons les mêmes histoires."
    ]
  },
  {
    inf: "sortir", en: "to go out",
    past:    ["je suis sorti(e)", "tu es sorti(e)", "il/elle/on est sorti(e)", "nous sommes sorti(e)s", "vous êtes sorti(e)(s)", "ils/elles sont sorti(e)s"],
    present: ["je sors", "tu sors", "il/elle/on sort", "nous sortons", "vous sortez", "ils/elles sortent"],
    futur:   ["je sortirai", "tu sortiras", "il/elle/on sortira", "nous sortirons", "vous sortirez", "ils/elles sortiront"],
    examples: [
      "Je sors avec mes amis ce soir.",
      "Tu sors souvent le week-end ?",
      "Ils sortent du bureau à dix-huit heures."
    ]
  },
  {
    inf: "partir", en: "to leave",
    past:    ["je suis parti(e)", "tu es parti(e)", "il/elle/on est parti(e)", "nous sommes parti(e)s", "vous êtes parti(e)(s)", "ils/elles sont parti(e)s"],
    present: ["je pars", "tu pars", "il/elle/on part", "nous partons", "vous partez", "ils/elles partent"],
    futur:   ["je partirai", "tu partiras", "il/elle/on partira", "nous partirons", "vous partirez", "ils/elles partiront"],
    examples: [
      "Je pars en voyage la semaine prochaine.",
      "Tu pars déjà ? Reste encore un peu !",
      "Nous partons tôt pour éviter le trafic."
    ]
  },
  {
    inf: "arriver", en: "to arrive",
    past:    ["je suis arrivé(e)", "tu es arrivé(e)", "il/elle/on est arrivé(e)", "nous sommes arrivé(e)s", "vous êtes arrivé(e)(s)", "ils/elles sont arrivé(e)s"],
    present: ["j'arrive", "tu arrives", "il/elle/on arrive", "nous arrivons", "vous arrivez", "ils/elles arrivent"],
    futur:   ["j'arriverai", "tu arriveras", "il/elle/on arrivera", "nous arriverons", "vous arriverez", "ils/elles arriveront"],
    examples: [
      "J'arrive au bureau à neuf heures.",
      "Tu arrives toujours en retard !",
      "Nous arrivons demain matin à l'aéroport."
    ]
  },
  {
    inf: "acheter", en: "to buy",
    past:    ["j'ai acheté", "tu as acheté", "il/elle/on a acheté", "nous avons acheté", "vous avez acheté", "ils/elles ont acheté"],
    present: ["j'achète", "tu achètes", "il/elle/on achète", "nous achetons", "vous achetez", "ils/elles achètent"],
    futur:   ["j'achèterai", "tu achèteras", "il/elle/on achètera", "nous achèterons", "vous achèterez", "ils/elles achèteront"],
    examples: [
      "J'achète du pain frais chaque matin.",
      "Tu achètes ce livre ou pas ?",
      "Nous achetons une nouvelle voiture cette année."
    ]
  },
  {
    inf: "travailler", en: "to work",
    past:    ["j'ai travaillé", "tu as travaillé", "il/elle/on a travaillé", "nous avons travaillé", "vous avez travaillé", "ils/elles ont travaillé"],
    present: ["je travaille", "tu travailles", "il/elle/on travaille", "nous travaillons", "vous travaillez", "ils/elles travaillent"],
    futur:   ["je travaillerai", "tu travailleras", "il/elle/on travaillera", "nous travaillerons", "vous travaillerez", "ils/elles travailleront"],
    examples: [
      "Je travaille dans une grande entreprise.",
      "Tu travailles trop, il faut te reposer.",
      "Nous travaillons ensemble sur ce projet."
    ]
  },
  {
    inf: "chercher", en: "to look for",
    past:    ["j'ai cherché", "tu as cherché", "il/elle/on a cherché", "nous avons cherché", "vous avez cherché", "ils/elles ont cherché"],
    present: ["je cherche", "tu cherches", "il/elle/on cherche", "nous cherchons", "vous cherchez", "ils/elles cherchent"],
    futur:   ["je chercherai", "tu chercheras", "il/elle/on cherchera", "nous chercherons", "vous chercherez", "ils/elles chercheront"],
    examples: [
      "Je cherche mes clés depuis dix minutes.",
      "Tu cherches un travail en ce moment ?",
      "Nous cherchons un appartement plus grand."
    ]
  }
];

const PRONOUNS = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
