const ROLES_DATA = [
  // --- INSPIREE DU JEU DE BASE ---
  {
    id: "maire",
    name: "Maire",
    category: "base",
    team: "neutre",
    image: "assets/maire.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Capitaine",
    cardText: "« Vous avez été élu maire, en cas d’égalité votre vote compte double. »",
    gameplay: "Au jour numéro 1, un des joueurs est élu (désigné par ses camarades) pour obtenir cette carte (en supplément de la sienne). Si pendant le vote qui se réalise en journée il y a une égalité entre deux joueurs, c’est alors le maire qui va décider de qui éliminer. Lors de la mort du maire, c’est à lui de choisir son successeur. Le dictateur peut cependant voler votre rôle de maire s’il réussit son coup d’État.",
    tip: "Si vous mourez, faites attention à qui vous donnez votre carte. Il est conseillé de donner la carte à un joueur dit sûr, mais essayez de ne pas privilégier une personne avec un rôle trop important : elle pourrait mourir le lendemain et donner le rôle à une mauvaise personne. Si vous êtes loup, adaptez-vous au jeu : si vous donnez la carte à une personne, elle sera suspectée ou non selon si le niveau de jeu est élevé. Tirez parti de cette confusion."
  },
  {
    id: "villageois",
    name: "Villageois",
    category: "base",
    team: "village",
    image: "assets/villageois.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Villageois-Villageois",
    cardText: "« Le jour, il doit débattre et voter pour éliminer les loups. »",
    gameplay: "C’est le rôle de base, sans aucun pouvoir ni action particulière. Vous êtes un joueur de confiance. Votre but : rester discret et analyser tout ce qui se passe autour de vous, car vous êtes le détective de cette partie !",
    tip: "Le villageois est simple à jouer, il faut donc en profiter pour recoller les morceaux, écouter et être attentif aux mouvements de la nuit. Ce rôle permet d’avoir un esprit critique. Il n’est pas nul, il est stratégique."
  },
  {
    id: "chasseur",
    name: "Chasseur",
    category: "base",
    team: "village",
    image: "assets/chasseur.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Chasseur",
    cardText: "« À sa mort, il peut tuer un joueur de son choix. »",
    gameplay: "Très similaire au villageois, aucun pouvoir ou action particulière ne lui est donné la nuit. Sauf lorsqu'il meurt : il peut, sans communiquer, éliminer un joueur de son choix. Vous êtes un joueur de confiance. Votre but : rester discret et analyser tout autour de vous.",
    tip: "Le chasseur est simple à jouer, il faut donc en profiter pour recoller les morceaux, écouter et être attentif aux mouvements de la nuit. Ce rôle permet d’avoir un esprit critique. Il n’est pas nul, il est stratégique et permet de créer des moments décisifs. Ayez toujours en tête une accusation ou quelqu’un de suspect."
  },
  {
    id: "cupidon",
    name: "Cupidon",
    category: "base",
    team: "village",
    image: "assets/cupidon.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Cupidon",
    cardText: "« Il peut lier deux destins dans le village. »",
    gameplay: "Très similaire au villageois, à la différence qu’au début de la première nuit il choisit deux joueurs qu’il unira. Il a gagné si le village gagne et si le couple est en vie. Si une des personnes en couple meurt, l’autre se suicide. Vous êtes un joueur de confiance. Votre but : rester discret et analyser tout autour de vous.",
    tip: "Cupidon est simple à jouer, il faut donc en profiter pour recoller les morceaux, écouter et être attentif aux mouvements de la nuit. Ce rôle permet d’avoir un esprit critique. Il n’est pas nul, il est stratégique. Vous avez connaissance des deux amoureux, vous savez donc ce qui se passe davantage dans le jeu que les autres. Gardez ces informations précieuses pour vous, et essayez de les protéger."
  },
  {
    id: "voyante",
    name: "Voyante",
    category: "base",
    team: "village",
    image: "assets/voyante.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Voyante",
    cardText: "« Chaque nuit, elle voit la carte d’un joueur. »",
    gameplay: "Chaque nuit, elle est appelée par le maître du jeu pour connaître la carte d’un joueur qu’elle désigne du doigt. Elle a le pouvoir de l’information, c’est un rôle phare.",
    tip: "Au début de la partie, regardez la position de la première victime. La première victime des loups a tendance à être à l’opposé des loups, ce qui est utile pour savoir où regarder la nuit prochaine. Essayez de vous faire repérer par le village en tant que rôle important le plus tard possible pour éviter d’être prise pour cible."
  },
  {
    id: "petite_fille",
    name: "Petite Fille",
    category: "base",
    team: "village",
    image: "assets/petite_fille.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Petite_Fille",
    cardText: "« Elle peut discrètement observer les loups-garous la nuit. »",
    gameplay: "Lors du passage des loups-garous, et uniquement à ce moment-là, la petite fille, insomniaque, décide d’observer ce qu’il se passe, tout en restant le plus discrète possible. La petite fille n’a pas le droit de se faire passer pour un loup, sauf dans le cas où il y a un loup-garou voyant. Dans ce cas-là, elle devra rester fair-play et ne suspecter qu’un seul loup à la fois.",
    tip: "Ne tentez pas de mettre vos mains sur votre visage et de simplement écarter vos doigts. Essayez plutôt d’être avachi sur la table, les bras croisés, en vous laissant une petite fenêtre de visibilité sur votre gauche, puis sur votre droite la nuit suivante. Cela permet de sécuriser certains joueurs et de trouver des loups proches en restant discrète. Sinon, c’est que le loup est hors de votre visibilité, en face de vous."
  },
  {
    id: "sorciere",
    name: "Sorcière",
    category: "base",
    team: "village",
    image: "assets/sorciere.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Sorci%C3%A8re",
    cardText: "« Une fois par partie, elle peut sauver et / ou tuer un joueur. »",
    gameplay: "Chaque nuit, elle sera appelée pour décider si elle souhaite utiliser ses potions. Elle possède une potion de soins utilisable une seule et unique fois dans la partie, et une potion de mort utilisable elle aussi une seule fois. La nuit, elle peut soit utiliser une seule de ces potions, soit les deux, soit aucune.",
    tip: "En tant que sorcière, ce rôle est très puissant et il faut savoir utiliser ses potions à son avantage, jamais au hasard. Il ne faut jamais utiliser ses potions le premier soir, excepté si la personne tuée est soi-même (sauf dans le cas de l'héritier : le sacrifice de son propre rôle pour permettre à l'héritier de devenir sorcière et non loup est un avantage). Je conseille aussi de ne pas utiliser sa potion de mort tant qu'il vous reste votre potion de vie. Tuer le seul suspect sans information rendra le prochain vote inutile."
  },
  {
    id: "voleur",
    name: "Voleur",
    category: "base",
    team: "neutre",
    image: "assets/voleur.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Voleur",
    cardText: "« Il peut changer sa carte avec une autre sans qu’il soit au courant. »",
    gameplay: "Il existe deux variantes. Soit, lors de la première nuit, il est appelé et choisit une personne avec qui échanger sa carte. Le voleur prend connaissance du rôle de la carte, mais l’autre joueur ne le saura qu'à sa mort (en cas de rôle contenant un pouvoir, le pouvoir du joueur volé n'aura aucun effet). Soit, lorsqu'il est appelé la première nuit, il peut choisir un rôle parmi deux cartes proposées au centre, ou refuser et devenir un simple villageois.",
    tip: "Le voleur a la possibilité d’innocenter un joueur, ou d’obtenir un pouvoir puissant. Regarder les réactions des joueurs lorsqu’ils découvrent leur carte est le seul moyen pour essayer d’avoir une bonne carte."
  },
  {
    id: "loup_garou",
    name: "Loup-garou",
    category: "base",
    team: "loup",
    image: "assets/loup_garou.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Simple_Loup-Garou",
    cardText: "« Chaque nuit, il désigne qui il souhaite tuer. »",
    gameplay: "Toutes les nuits, les loups se lèvent pour choisir qui tuer pendant la nuit.",
    tip: "Si la petite fille est présente, c’est votre ennemie numéro 1. Cependant, il peut être tentant de se faire très discret pour éviter de se faire voir, parfois beaucoup trop discret ; le maître du jeu vous voit alors mal, et dites-vous que plus l’éveil des loups dure, plus la petite fille a le temps de vous observer. Le but est d'être rapide. Chaque loup doit regarder les personnes qui l'entourent et surveiller le coin de leurs yeux."
  },

  // --- INSPIREE D'EXTENSIONS ---
  {
    id: "renard",
    name: "Renard",
    category: "extension",
    team: "village",
    image: "assets/renard.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Renard",
    cardText: "« Il désigne 3 personnes adjacentes, si un est un loup, le maître du jeu le signale et le renard peut réutiliser son pouvoir. »",
    gameplay: "Il est appelé la nuit (tant que son pouvoir est actif) pour sélectionner un groupe de trois personnes côte à côte. Si parmi elles se trouve un loup, le maître du jeu le lui signale, mais si les trois sont villageois, il perd son pouvoir et ne se réveillera plus de la nuit.",
    tip: "Ce rôle pourrait faire penser à une voyante de moindre qualité, mais je le trouve beaucoup plus puissant : il travaille sur un plus large rayon. Même s’il tombe sur trois villageois d'un coup (ce qui lui fait perdre son pouvoir), cela lui permet tout de même d’innocenter 3 personnes en une seule nuit, ce qui est essentiel ! La meilleure technique sans information reste de faire un balayage, ou de viser directement si des innocents sont déjà connus. Il ne fonctionne pas comme la voyante d’aura, seuls les loups lui sont signalés."
  },
  {
    id: "comedien",
    name: "Comédien",
    category: "extension",
    team: "village",
    image: "assets/comedien.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Com%C3%A9dien",
    cardText: "« Chaque nuit il choisit un joueur dont il va copier le pouvoir (si c’est un loup il ne fait rien). »",
    gameplay: "Il existe 2 variantes. Soit chaque nuit on l'appelle et il désigne un joueur : si ce dernier a un rôle avec un pouvoir (Voyante, Sorcière, Renard...), le Comédien connaîtra l’identité de la carte et pourra la jouer. En revanche, si c’est un loup, un rôle à usage de début de partie ou un rôle dont le pouvoir n’est effectif que le jour (Cupidon, Loup-Garou Blanc, Kamikaze...), il ne connaîtra pas la carte et devra se rendormir. Il ne peut pas choisir une personne morte ni la même personne deux nuits d'affilée. Soit, avant la partie, le meneur choisit 3 cartes de rôle : le Comédien pourra, chaque nuit, réaliser le rôle d’une de ces trois cartes au choix, sachant qu'elles sont à usage unique.",
    tip: "Dans la première variante, il est essentiel de chercher les rôles importants et donc de faire attention aux discussions de jour. Pour la seconde variante, on ne sait pas quand on va mourir, donc autant utiliser les rôles rapidement, selon la carte évidemment."
  },
  {
    id: "chevalier_rouille",
    name: "Chevalier Rouillé",
    category: "extension",
    team: "village",
    image: "assets/chevalier_rouille.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Chevalier_à_l%27Épée_Rouillée",
    cardText: "« S’il est tué, la nuit prochaine, le loup à sa gauche mourra. »",
    gameplay: "C’est un villageois, sauf que s’il est tué par les loups, et par les loups uniquement, le jour suivant, la mort d’un des loups sera forcément annoncée, et ce sera le premier loup à sa gauche !",
    tip: "Ce rôle est d’une grande puissance. La nuit, lors du passage des loups, rien ne vous empêche de faire mine d'avoir le sommeil léger : vous sacrifier en paraissant suspect est le meilleur moyen de tuer un loup à coup sûr ! Votre partie sera certes de courte durée, mais pour le bonheur de tout le monde, car toutes les personnes situées à gauche entre vous et le loup tué sont ainsi innocentées."
  },
  {
    id: "ancien_du_village",
    name: "Ancien du Village",
    category: "extension",
    team: "village",
    image: "assets/ancien_du_village.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Ancien",
    cardText: "« Il résiste à la première attaque des loups. »",
    gameplay: "Très similaire au villageois, à la différence que vous pouvez survivre à une attaque des loups. Pour que les loups puissent vous tuer, ils doivent vous attaquer deux fois ! Vous êtes un joueur de confiance. Votre but : rester discret et analyser tout autour de vous.",
    tip: "L'Ancien du Village est simple à jouer. Il faut en profiter pour recoller les morceaux, écouter et être attentif aux mouvements de la nuit. Ce rôle permet d'avoir un esprit critique. Il n'est pas nul, il est stratégique."
  },
  {
    id: "garde",
    name: "Garde",
    category: "extension",
    team: "village",
    image: "assets/garde.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Salvateur",
    cardText: "« Chaque nuit, il choisit une personne qui sera protégée des loups uniquement. »",
    gameplay: "Chaque nuit, il est appelé pour faire la garde devant la maison d’un habitant. Ses loyaux services ne peuvent pas être dispensés pour la même personne deux fois d'affilée. Le Garde peut se protéger lui-même.",
    tip: "Il faut repérer au plus vite les personnes importantes de la partie. Sinon, se protéger soi-même est également une bonne option. Après tout, le Garde est une carte très importante !"
  },
  {
    id: "enfant_sauvage",
    name: "Enfant Sauvage",
    category: "extension",
    team: "village",
    image: "assets/enfant_sauvage.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Enfant_Sauvage",
    cardText: "« Il choisit une personne, selon son rôle il fait équipe avec les loups ou les villageois. »",
    gameplay: "Il est appelé la première nuit pour choisir un parent. Ils pourront se reconnaître et le parent pourra lui montrer sa carte. Si sa carte est un loup, l'Enfant Sauvage fait équipe avec les loups mais ne se réveille pas avec eux. Si la carte est du camp du village, il devient villageois. Si la carte est neutre, son but est de faire gagner son parent !",
    tip: "Le plus important ici est la communication. Si le parent est un loup, il devra avertir les autres loups durant la nuit que c'est son enfant. Si c'est un villageois, cela représente un avantage car ils savent tous les deux qu'ils sont innocents."
  },
  {
    id: "ange",
    name: "Ange",
    category: "extension",
    team: "solitaire",
    image: "assets/ange.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Ange",
    cardText: "« Son but, mourir dès le premier vote des villageois pour gagner la partie, sinon il devient villageois. »",
    gameplay: "L'Ange doit tout faire pour paraître suspect et se faire éliminer au premier vote du jour pour remporter la partie. S'il échoue, il devient un simple villageois. Cela peut être un choix de jeu, mais c'est toujours amusant d'essayer ! Le but de ce rôle est d'obliger les joueurs à jouer fair-play et à ne pas éliminer d'office les nouveaux joueurs. Cela apporte aussi une tension dans les votes. Le vote blanc est interdit au premier tour.",
    tip: "Lors de l’appel des loups, n’hésitez pas à bouger un petit peu. Ne parlez pas. Le jour, si on vous accuse, énervez-vous et jouez de manière agressive. Vous pouvez aussi accuser un joueur jugé innocent, ou accuser plusieurs personnes pour vous mettre les autres joueurs à dos !"
  },
  {
    id: "chien_loup",
    name: "Chien-loup",
    category: "extension",
    team: "neutre", // Modifié en neutre
    image: "assets/chien_loup.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Chien-loup",
    cardText: "« Il peut choisir d’être un villageois ou un loup-garou. »",
    gameplay: "Lors de la première nuit, il est réveillé et signale s'il veut être villageois ou loup-garou pour le restant de la partie. (C'est surtout utile pour le suivi des rôles par le maître du jeu et pour la Voyante d'Aura.)",
    tip: "Ce rôle est à double tranchant. Soit vous voulez un jeu dangereux et vous choisissez d'être loup, soit vous choisissez de donner l'avantage aux villageois en devenant villageois. Dans l'équilibre du jeu, ce rôle est vu comme une force pour les loups. Choisir d'être villageois retire un loup potentiel, ce qui avantage le village et facilite votre victoire."
  },
  {
    id: "grand_mechant_loup",
    name: "Grand Méchant Loup",
    category: "extension",
    team: "loup",
    image: "assets/grand_mechant_loup.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Grand-M%C3%A9chant-Loup",
    cardText: "« Tant qu’aucun loup n’est tué, il se réveille une seconde fois pour tuer. »",
    gameplay: "Il est appelé en même temps que les loups pour éliminer un joueur. Si aucun de ses confrères n'a été tué depuis le début de la partie, il peut se réveiller une seconde fois pour tuer une autre personne.",
    tip: "Lors de votre second tour, vous agissez seul : veillez à ne pas tuer l'un de vos confrères. Faites déjà votre choix dans votre tête lorsque vous êtes éveillé avec les autres loups !"
  },
  {
    id: "loup_garou_blanc",
    name: "Loup-garou Blanc",
    category: "extension",
    team: "solitaire",
    image: "assets/loup_garou_blanc.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Loup_Blanc",
    cardText: "« Chaque nuit, il peut tuer un loup en plus de la victime des loups. Son but est de finir seul. »",
    gameplay: "Il est appelé toutes les nuits avec les loups pour choisir une victime avec eux, puis il est réveillé une seconde fois pour décider s’il veut ou non éliminer un loup.",
    tip: "Le jeu du Loup Blanc peut être complexe. Votre priorité reste d'éliminer le village. Tant que vous êtes au moins trois loups, coopérez avec eux pour ne pas vous faire éliminer par le village. Si des doutes apparaissent sur vous, accusez discrètement l'un de vos confrères (mais attention, cela révélera aux autres loups que vous êtes le Loup Blanc). Pour commencer à éliminer vos confrères, attendez qu'il ne reste que 4 ou 5 joueurs en dehors des loups. Si vous n'êtes plus que deux loups, cherchez à éliminer le second avant qu'il ne vous dénonce. N'éliminez jamais de loup en début de partie, faites-le uniquement quand les loups ont l'avantage !"
  },
  {
    id: "loup_garou_infect",
    name: "Loup-garou Infect",
    category: "extension",
    team: "loup",
    image: "assets/loup_garou_infect.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Infect_P%C3%A8re_des_Loups",
    cardText: "« Une fois dans la partie, il peut transformer un joueur mordu en loup au lieu de le tuer. »",
    gameplay: "Il se réveille avec les loups, choisit une victime avec eux, puis se réveille de nouveau seul pour décider s’il veut ou non transformer la victime en loup-garou. Attention, il ne peut infecter qu'une seule fois dans la partie !",
    tip: "N'infectez jamais le premier soir. Attendez patiemment les informations : le but est de repérer un rôle important (mais pas trop exposé non plus), ou un joueur innocenté plusieurs fois. C'est lui qu'il faudra cibler ! Si votre vie est menacée et que vous n'avez pas encore utilisé votre pouvoir, essayez de retarder le vote d'un tour en accusant quelqu'un d'autre (quitte à parier votre propre vie), puis utilisez obligatoirement votre pouvoir d'infection la nuit suivante."
  },

  // --- INSPIREE DU JEU WOLFY ---
  {
    id: "voyante_daura",
    name: "Voyante d'Aura",
    category: "wolfy",
    team: "village",
    image: "assets/voyante_daura.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Voyante_d%27aura",
    cardText: "« Chaque nuit, elle peut savoir si un joueur est malveillant ou bienveillant. »",
    gameplay: "Chaque nuit, elle se réveille et désigne une personne. Le maître du jeu prend connaissance de sa carte et lui indique si elle a une aura positive (bienveillante) ou négative (malveillante). Les joueurs considérés comme négatifs sont à définir avant la partie (loups, dictateur, kamikaze, ange au 1er tour, chien-loup s'il est loup...).",
    tip: "Il faut toujours garder en tête les rôles actifs dans la partie afin de savoir si la personne visée est un loup ou autre chose. Les débats de jour communiquent aussi des informations précieuses. C'est également le seul rôle capable de savoir si le Chien-Loup est devenu loup ou non."
  },
  {
    id: "heritier",
    name: "Héritier",
    category: "wolfy",
    team: "neutre", // Modifié en neutre
    image: "assets/heritier.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/H%C3%A9ritier",
    cardText: "« Villageois au départ, il récupère le rôle de la première personne qui meurt. »",
    gameplay: "L'Héritier récupère le premier rôle annoncé mort par le maître du jeu. Si le Loup Cache-Cache est actif, il sera appelé pendant la nuit pour se faire attribuer son nouveau rôle.",
    tip: "Consultez la fiche du rôle que vous obtenez, car vous pouvez hériter de n'importe quel rôle !"
  },
  {
    id: "chaperon_rose",
    name: "Chaperon Rose",
    category: "wolfy",
    team: "village",
    image: "assets/chaperon_rose.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Chaperon_rouge",
    cardText: "« Tant que le couple est en vie, les loups ne peuvent pas la tuer. »",
    gameplay: "Le Chaperon Rose est un villageois protégé par l’amour. Tant que le couple est en vie, elle est totalement immunisée contre les loups, mais pas contre la sorcière, etc.",
    tip: "Le Chaperon Rose est simple à jouer : il faut en profiter pour recoller les morceaux, écouter et être attentif aux mouvements de la nuit. Ce rôle permet d’avoir un esprit critique. Il n’est pas nul, il est stratégique."
  },
  {
    id: "dictateur",
    name: "Dictateur",
    category: "wolfy",
    team: "village",
    image: "assets/dictateur.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Dictateur",
    cardText: "« En dévoilant son rôle, il décide de qui éliminer. Si c’est un loup, il devient maire, sinon il meurt. »",
    gameplay: "Cette carte est similaire au villageois, excepté qu’il possède un coup spécial à usage unique. Une fois dans la partie, en journée durant les débats, il peut retourner sa carte devant tout le monde et s'emparer du vote du village pour éliminer quelqu’un. Si c’est un loup, il réussit son coup d’État et devient Maire. S’il se trompe, il meurt et le village se rendort immédiatement sans pouvoir voter.",
    tip: "Si le village a des soupçons solides sur un loup en milieu de partie, révélez votre carte et prenez le risque : cela prouvera votre allégeance au village, car vous êtes souvent vu comme ayant une aura négative par la Voyante d'Aura."
  },
  {
    id: "necromancien",
    name: "Nécromancien",
    category: "wolfy",
    team: "village",
    image: "assets/necromancien.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/N%C3%A9cromancien",
    cardText: "« Il peut communiquer à l’aide de gestes avec la dernière victime des loups. »",
    gameplay: "Il ne se réveille pas la nuit tant qu’il n'y a eu aucune victime. Mais dès la première victime des loups, le maître du jeu le réveille et lui indique avec qui il peut communiquer. Libre à lui de faire confiance ou non.",
    tip: "Ne faites pas attention à ce que disent les loups morts. Écoutez plutôt ce que les rôles à pouvoir ont à vous transmettre. Ce rôle étant difficile à animer pour le maître du jeu, soyez indulgent !"
  },
  {
    id: "loup_garou_bavard",
    name: "Loup-garou Bavard",
    category: "wolfy",
    team: "loup",
    image: "assets/loup_garou_bavard.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Loup_Bavard",
    cardText: "« Chaque jour, il est obligé de prononcer le mot annoncé pour contrer la mort. »",
    gameplay: "Au début de chaque jour, un mot différent lui sera indiqué par le maître du jeu (par exemple « loup »). Pour survivre, le Loup Bavard doit prononcer ce mot (ou un mot le contenant, comme « loupé ») durant la journée. S'il ne l'a pas dit avant la fin du vote, il meurt.",
    tip: "C’est un rôle très stratégique car il demande beaucoup d'attention du maître du jeu, qui doit surveiller tout ce que vous dites. Faites en sorte que le mot soit bien audible pour éviter une mort accidentelle. Le meilleur moment pour le placer est lorsque plusieurs joueurs parlent en temps réel : camoufler ce mot dans une discussion animée est le moyen idéal, avant que les autres n'y prêtent attention."
  },
  {
    id: "loup_garou_noir",
    name: "Loup-garou Noir",
    category: "wolfy",
    team: "loup",
    image: "assets/loup_garou_noir.webp",
    wiki: "https://loupgarou.fandom.com/fr/wiki/Infect_P%C3%A8re_des_Loups",
    cardText: "« Lorsqu’il est éliminé, il peut maudire un joueur qui deviendra loup la nuit suivante. »",
    gameplay: "C’est une variante du loup infect. Il est appelé en même temps que les loups pour chasser, et il sera réveillé après sa mort pour maudir une personne qui deviendra loup en plus de conserver son propre rôle.",
    tip: "Le but est de maudir non pas le rôle le plus exposé, mais un joueur considéré comme totalement innocent par le village. Très peu de soupçons pèsent généralement sur ces joueurs."
  },

  // --- CARTES INVENTEES ---
  {
    id: "parasite",
    name: "Parasite",
    category: "invente",
    team: "neutre", // Modifié en neutre
    image: "assets/parasite.webp",
    wiki: null,
    cardText: "« Il choisit un hôte en début de partie. Tant qu’il est en vie, il ne peut pas mourir ; si l’hôte meurt, il prend son pouvoir. »",
    gameplay: "Variante 1 : il est appelé lors de la première nuit pour choisir un joueur qu’il va parasiter. Tant que son hôte est en vie, le Parasite ne peut pas être tué par les loups. Si son hôte meurt, il prend son rôle (si c’est un loup, il devient loup ; si c’est la sorcière, il devient sorcière, etc.). Variante 2 : il choisit son hôte la première nuit ; tant que celui-ci est en vie, il est immunisé contre tout ce qui pourrait le tuer la nuit. À la mort de son hôte, il récupère sa carte, sauf s'il s'agit d'un loup-garou, auquel cas il devient simple villageois. Selon les règles du maître du jeu, il peut également résister aux infections (comme celle du Loup Noir) durant la partie.",
    tip: "Ce rôle est sûrement l'un des plus puissants de la partie. Observer les réactions des joueurs lorsqu’ils découvrent leur carte en début de partie est le seul moyen de faire le bon choix !"
  },
  {
    id: "enqueteur_fou",
    name: "Enquêteur Fou",
    category: "invente",
    team: "village",
    image: "assets/enqueteur_fou.webp",
    wiki: null,
    cardText: "« Chaque nuit, il reçoit une information plus ou moins vraie par le maître du jeu. »",
    gameplay: "Il se réveille chaque nuit. Le maître du jeu lui mime ou lui désigne un événement qui s'est produit... ou qui ne s'est pas produit durant la nuit. Cela peut aider à orienter les suspicions, mais sans aucune certitude.",
    tip: "Les indices dépendent de la personnalité du maître du jeu. Si des soupçons pèsent déjà sur un joueur et que le maître du jeu semble les valider par un mime, c'est probablement un loup ! Sachez également que si le village domine la partie, le maître du jeu risque de vous donner des indices moins directs pour rééquilibrer le jeu."
  },
  {
    id: "pestifier",
    name: "Pestifier",
    category: "invente",
    team: "village",
    image: "assets/pestifier.webp",
    wiki: null,
    cardText: "« S’il meurt, les pouvoirs de la nuit suivante sont désactivés. »",
    gameplay: "Il se comporte comme un villageois classique. Cependant, à sa mort, la nuit suivante s’annonce très courte, car seul le tour des loups-garous sera appelé !",
    tip: "Cette carte peut complètement chambouler le jeu en faveur des loups. Si vous devez mourir, mieux vaut que ce soit en début de partie, car en fin de partie, priver le village de ses pouvoirs nocturnes est fatal. Ce rôle est difficile à manipuler, il faut parfois laisser faire la chance. Sa présence pousse à la réflexion lors du vote de jour."
  },
  {
    id: "reflet",
    name: "Reflet",
    category: "invente",
    team: "village",
    image: "assets/reflet.webp",
    wiki: null,
    cardText: "« Si un pouvoir est utilisé contre lui, il est renvoyé à son utilisateur. »",
    gameplay: "Il se comporte comme un villageois. Cependant, si la Sorcière, la Voyante ou tout autre rôle tente d'utiliser son pouvoir sur lui (ou de l'infecter), le sort retourne immédiatement contre l'expéditeur ! Si la Voyante veut découvrir sa carte, elle verra sa propre carte. Si la Sorcière tente de le tuer, elle s'empoisonne elle-même. Attention : le Reflet n'est pas protégé contre les actions physiques (les loups-garous ou la protection du Garde).",
    tip: "Le but de cette carte est d'ajouter de la confusion. Tout joueur doit se rappeler que le Reflet existe avant d'utiliser son pouvoir, ce qui rend certains choix très tendus."
  },
  {
    id: "parieur",
    name: "Parieur",
    category: "invente",
    team: "neutre",
    image: "assets/parieur.webp",
    wiki: null,
    cardText: "« Chaque nuit, il choisit un joueur. S'il reste en vie, alors il ne peut pas mourir, sinon il meurt. »",
    gameplay: "C’est un rôle qui se moque complètement des loups ou des villageois. Tout ce qui l'intéresse, c'est le pari. Son but est de finir la partie en ayant parié correctement chaque nuit sans se tromper.",
    tip: "Ce rôle ne peut mourir que de sa propre initiative suite à une erreur de pari, par le vote du village, le tir du Chasseur ou l'explosion du Kamikaze. À vous d'être stratégique et de viser des rôles qui seront protégés durant la nuit."
  },
  {
    id: "jumeaux_ennemies",
    name: "Jumeaux Ennemies",
    category: "invente",
    team: "village",
    image: "assets/jumeaux_ennemies.webp",
    wiki: null,
    cardText: "« Il fera tout pour tuer son frère avant la fin de la partie, sinon il ne pourra pas gagner avec le village. »",
    gameplay: "Lors de la première nuit, les jumeaux se réveillent pour s'identifier. Ils peuvent échanger discrètement des informations. Leur but est d'éliminer l'autre jumeau avant que celui-ci ne le fasse, pour pouvoir remporter la victoire avec le village. L'élimination du frère ne mettant pas fin à la partie, le jumeau survivant doit continuer à jouer.",
    tip: "La meilleure stratégie est d’obtenir la carte de Maire et de prétendre que vous n’avez pas de pistes tout en encourageant le vote, pour accuser votre frère sans éveiller les soupçons. Sinon, espérez que votre frère soit éliminé par les loups ou la Sorcière avant qu'il ne puisse vous cibler !"
  },
  {
    id: "tueuse_en_serie",
    name: "Tueuse en Série",
    category: "invente",
    team: "village",
    image: "assets/tueuse_en_serie.webp",
    wiki: null,
    cardText: "« Chaque nuit, elle peut tuer quelqu’un, mais ne tuez pas d’innocent, sinon vous perdrez votre pouvoir ! »",
    gameplay: "Elle est appelée chaque nuit tant que son pouvoir est actif. Elle peut choisir d'éliminer un joueur ou de s'abstenir. Si sa victime est un loup-garou, elle conserve son pouvoir de meurtre. Si sa victime est un villageois, elle perd définitivement son pouvoir.",
    tip: "Ne tuez pas sans suspicion ni information solide, et donc jamais la première nuit !"
  },
  {
    id: "villageois_resistant",
    name: "Villageois Résistant",
    category: "invente",
    team: "village",
    image: "assets/villageois_resistant.webp",
    wiki: null,
    cardText: "« Un villageois, qui peut voter un tour de plus après sa mort sans communiquer. »",
    gameplay: "Il se comporte comme un villageois classique. Cependant, il apporte un avantage non négligeable en permettant de voter une dernière fois lors du jour suivant sa mort, ce qui s'avère décisif en fin de partie.",
    tip: "Restez très attentif aux débats car, en fin de partie, votre vote post-mortem peut décider de l'issue du jeu !"
  },
  {
    id: "kamikaze",
    name: "Kamikaze",
    category: "invente",
    team: "village",
    image: "assets/kamikaze.webp",
    wiki: null,
    cardText: "« Il peut tuer quelqu’un en révélant sa carte, cela le tue également. »",
    gameplay: "Il se comporte comme un villageois. Cependant, en journée durant les débats, il peut révéler sa carte pour éliminer n'importe quel joueur avec lui. La grande différence avec le Dictateur est que le village continue à voter normalement, mais le Kamikaze meurt dans tous les cas.",
    tip: "Si le village est dans une impasse, ou si vous êtes accusé à tort, vous pouvez vous sacrifier pour débloquer la situation en emportant un loup avec vous !"
  },
  {
    id: "le_faux_mort",
    name: "Le Faux Mort",
    category: "invente",
    team: "village",
    image: "assets/le_faux_mort.webp",
    wiki: null,
    cardText: "« Une fois dans la partie, il peut faire croire qu’il est mort alors qu’il reste vivant, l’immunisant du vote et des attaques. »",
    gameplay: "Chaque nuit, tant que son pouvoir est disponible, il est réveillé pour décider s’il veut se faire passer pour mort. S'il l'active, il est déclaré mort (le maître du jeu retire sa carte). Il passe alors le vote de la journée et la nuit suivante. Sa carte réapparaît ensuite devant lui et il reprend le jeu normalement. Aucun pouvoir ne peut l'affecter pendant sa fausse mort.",
    tip: "Si la partie est tendue ou si vous êtes suspecté, c'est le moment d'utiliser votre pouvoir : disparaissez des radars !"
  },
  {
    id: "gardien_du_secret",
    name: "Gardien du Secret",
    category: "invente",
    team: "village",
    image: "assets/gardien_du_secret.webp",
    wiki: null,
    cardText: "« Peut protéger un joueur d’un vote. Le joueur protégé ne peut pas être éliminé ce jour-là. »",
    gameplay: "Il agit comme un protecteur contre les votes de jour. Il est appelé chaque nuit pour désigner un joueur. Contrairement au Garde, il peut choisir le même joueur plusieurs nuits d'affilée. Si le village vote pour éliminer ce joueur le lendemain, le vote est annulé et on passe directement à la nuit. Le Gardien peut se protéger lui-même.",
    tip: "C'est le rôle idéal pour soutenir vos suspicions ou assurer la victoire du village si la fin de partie est serrée en raison du faible nombre de joueurs."
  },
  {
    id: "linterlocuteur",
    name: "L'Interlocuteur",
    category: "invente",
    team: "village",
    image: "assets/linterlocuteur.webp",
    wiki: null,
    cardText: "« Deux fois dans la partie, il peut sortir du jeu pour demander de l’aide au maître du jeu. »",
    gameplay: "Il est réveillé chaque nuit pour décider s’il veut utiliser l'un de ses deux indices. S'il choisit d'en utiliser un, il a deux options : obtenir un mime du maître du jeu immédiatement durant la nuit, ou lui demander de faire une annonce publique le lendemain concernant un événement secret. Le mime sert à cibler un joueur précis. L'annonce de jour a lieu même si l'Interlocuteur meurt durant la nuit et concerne les événements survenus.",
    tip: "En début de partie, attendez au moins la seconde nuit pour utiliser le mime. En milieu ou fin de partie, privilégiez l’annonce publique de jour, au cas où vous seriez éliminé durant la nuit !"
  },
  {
    id: "loup_garou_voyant",
    name: "Loup-garou Voyant",
    category: "invente",
    team: "loup",
    image: "assets/loup_garou_voyant.webp",
    wiki: null,
    cardText: "« Chaque nuit, il peut découvrir le rôle d’une carte. »",
    gameplay: "Il cumule les attributs d'un loup-garou et d'une voyante. Chaque nuit, il se réveille seul pour voir la carte d’un joueur de son choix, puis se réveille avec la meute pour chasser. Dans cette configuration, la Petite Fille peut se faire passer pour un loup !",
    tip: "Si le Loup Blanc ou la Petite Fille est en jeu, utilisez votre pouvoir pour identifier rapidement vos compères et vos cibles. N'oubliez pas les identités de ceux qui se sont réveillés avec vous !"
  },
  {
    id: "loup_garou_infidele",
    name: "Loup-garou Infidèle",
    category: "invente",
    team: "loup",
    image: "assets/loup_garou_infidele.webp",
    wiki: null,
    cardText: "« C’est un loup-garou ordinaire, mais s’il est seul, il change pour faire partie des villageois. »",
    gameplay: "Il se comporte comme un loup ordinaire tant qu'il a des camarades en vie. Ne supportant pas de jouer seul, s'il se retrouve unique loup survivant de la partie, il abandonne son camp et fait gagner le village en se retirant.",
    tip: "Ce loup n'étant pas une menace à long terme si ses confrères meurent, vous n'êtes pas la cible prioritaire du village. Vous pouvez jouer sur cet aspect !"
  },
  {
    id: "loup_cache_cache",
    name: "Loup Cache-Cache",
    category: "invente",
    team: "loup",
    image: "assets/loup_cache_cache.webp",
    wiki: null,
    cardText: "« Tant que ce loup est en vie, la carte des victimes n’est pas montrée. »",
    gameplay: "Il se comporte comme un loup normal, mais sa présence modifie une règle fondamentale du jeu : tant qu'il est en vie, l'identité et le rôle des victimes annoncées par le maître du jeu restent secrets.",
    tip: "Ce rôle est parfait pour le bluff : si vous éliminez la Petite Fille, par exemple, rien ne vous empêche de faire croire à son camp qu'elle est toujours en vie ou que vous l'êtes !"
  }
];
