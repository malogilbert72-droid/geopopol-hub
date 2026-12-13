/* FICHES PAYS — contenu bilingue */
const PAYS = [
  {
    id:"usa", flag:"🇺🇸", name:{fr:"États-Unis", en:"United States"},
    facts:{
      cap:{fr:"Washington, D.C.",en:"Washington, D.C."},
      regime:{fr:"République fédérale présidentielle",en:"Federal presidential republic"},
      head:{fr:"Donald Trump (depuis 2025)",en:"Donald Trump (since 2025)"},
      pop:{fr:"≈ 335 millions",en:"≈ 335 million"},
      gdp:{fr:"≈ 29 000 Mds $ (1re mondiale)",en:"≈ $29 trillion (world #1)"},
      army:{fr:"≈ 1,3 M d'actifs, 11 porte-avions, arsenal nucléaire",en:"≈ 1.3M active troops, 11 aircraft carriers, nuclear arsenal"},
      alliances:{fr:"OTAN, AUKUS, QUAD, bilatérales Japon/Corée/Philippines",en:"NATO, AUKUS, QUAD, bilateral pacts with Japan/Korea/Philippines"}
    },
    history:{fr:"Indépendance en 1776, expansion continentale au XIXe, puissance mondiale après 1945. Chef du bloc occidental pendant la guerre froide, hyperpuissance incontestée après 1991, puis rivalité avec la Chine depuis les années 2010. Retours réguliers à l'isolationnisme partiel (Trump).",en:"Independence in 1776, continental expansion in the 19th century, global power after 1945. Leader of the Western bloc in the Cold War, unrivalled superpower after 1991, then rivalry with China from the 2010s. Recurrent returns to partial isolationism (Trump)."},
    system:{fr:"Président très puissant (élu pour 4 ans, max 2 mandats), Congrès à deux chambres, Cour suprême. Fédération de 50 États avec grandes marges locales (avortement, armes, fiscalité).",en:"A powerful president (elected for 4 years, max 2 terms), a two-chamber Congress, the Supreme Court. A federation of 50 states with wide local powers (abortion, guns, taxation)."},
    economy:{fr:"Économie la plus grande et innovante du monde (technologie, finance à Wall Street, énergie avec le schiste). Le dollar domine les échanges mondiaux. Déficits jumeaux (budget, commerce) et dette > 120 % du PIB.",en:"The world's largest and most innovative economy (technology, Wall Street finance, shale energy). The dollar dominates world trade. Twin deficits (budget, trade) and debt above 120% of GDP."},
    relations:{fr:["Chine : rivalité stratégique — droit de douane, Taïwan, semi-conducteurs, mer de Chine méridionale.","Europe/OTAN : allié fondateur, mais tensions sur la contribution des Européens à la défense.","Russie : sanctions depuis 2014, soutien à l'Ukraine après 2022.","Moyen-Orient : alliance étroite avec Israël, accords avec les monarchies du Golfe (Accords d'Abraham).","Amérique latine : pression historique (Cuba, Venezuela, migration)."],en:["China: strategic rivalry — tariffs, Taiwan, semiconductors, the South China Sea.","Europe/NATO: founding ally, but friction over European defence contributions.","Russia: sanctions since 2014, support for Ukraine after 2022.","Middle East: close alliance with Israel, deals with Gulf monarchies (Abraham Accords).","Latin America: historic pressure (Cuba, Venezuela, migration)."]},
    hotspots:{fr:["Taïwan : ambiguïté stratégique, menace chinoise récurrente.","Corée du Nord : programmes balistiques et nucléaires.","Mer de Chine méridionale : libertés de navigation.","Iran : dossier nucléaire."],en:["Taiwan: strategic ambiguity, recurring Chinese threats.","North Korea: ballistic and nuclear programmes.","South China Sea: freedom of navigation operations.","Iran: nuclear file."]}
  },
  {
    id:"chine", flag:"🇨🇳", name:{fr:"Chine", en:"China"},
    facts:{
      cap:{fr:"Pékin",en:"Beijing"},
      regime:{fr:"République populaire à parti unique (PCC)",en:"One-party People's Republic (CCP)"},
      head:{fr:"Xi Jinping (depuis 2012-2013)",en:"Xi Jinping (since 2012-2013)"},
      pop:{fr:"≈ 1,4 milliard",en:"≈ 1.4 billion"},
      gdp:{fr:"≈ 18 000 Mds $ (2e mondiale)",en:"≈ $18 trillion (world #2)"},
      army:{fr:"≈ 2 M d'actifs (1re), marine la plus nombreuse, arsenal nucléaire en croissance",en:"≈ 2M active troops (largest), biggest navy by hulls, growing nuclear arsenal"},
      alliances:{fr:"Partenariat « sans limites » avec la Russie, BRICS, OCS ; pas d'alliances militaires formelles",en:"'No-limits' partnership with Russia, BRICS, SCO; no formal military alliances"}
    },
    history:{fr:"Civilisation millénaire, humiliations coloniales au XIXe (« siècle d'humiliation »), république 1912, révolution communiste 1949, ouverture économique par Deng Xiaoping 1978, ascension fulgurante jusqu'au statut de deuxième puissance mondiale. Xi Jinping centralise le pouvoir et ambitionne une « communauté de destin » rivale de l'ordre américain.",en:"Millennia-old civilisation, colonial humiliations in the 19th century ('century of humiliation'), republic 1912, communist revolution 1949, economic opening under Deng Xiaoping 1978, a meteoric rise to second world power. Xi Jinping has centralised power and seeks a 'community of destiny' rival to the US order."},
    system:{fr:"État à parti unique : le Parti communiste chinois dirige tout (gouvernement, armée, économie, justice). Xi Jinping a supprimé la limite de deux mandats. Contrôle renforcé d'Internet, de Hong Kong (loi sécurité 2020) et du Xinjiang.",en:"A one-party state: the Chinese Communist Party runs everything (government, army, economy, courts). Xi Jinping removed the two-term limit. Tightened control of the internet, Hong Kong (2020 security law) and Xinjiang."},
    economy:{fr:"Usine du monde : première puissance exportatrice, leader des panneaux solaires, batteries, véhicules électriques et terres rares. Croissance ralentie, crise immobilière, vieillissement démographique. Stratégie « Made in China 2025 » et routes de la soie.",en:"The world's factory: top exporter, leader in solar panels, batteries, EVs and rare earths. Slowing growth, property crisis, ageing population. 'Made in China 2025' strategy and the Belt and Road."},
    relations:{fr:["États-Unis : rivalité techno-commerciale majeure (puces, Taïwan, tarifs).","Russie : rapprochement spectaculaire, achats d'énergie, appui diplomatique flou sur l'Ukraine.","Europe : partenaire commercial n°1 mais « concurrent systémique » officiellement.","Taïwan : « rébellion à réprimer » aux yeux de Pékin, exercices militaires autour de l'île.","Sud global : investissements massifs en Afrique, Amérique latine, Asie du Sud-Est."],en:["United States: major techno-trade rivalry (chips, Taiwan, tariffs).","Russia: a spectacular rapprochement, energy purchases, vague diplomatic support on Ukraine.","Europe: top trade partner but officially a 'systemic rival'.","Taiwan: a 'rebel province' in Beijing's eyes, military drills around the island.","Global South: massive investments in Africa, Latin America, Southeast Asia."]},
    hotspots:{fr:["Taïwan : risque de conflit le plus scruté au monde.","Mer de Chine méridionale : îles artificielles, conflits de souveraineté avec Philippines, Vietnam.","Frontière indienne : accrochages réguliers (Ladakh).","Corée du Nord : allié gênant."],en:["Taiwan: the world's most watched conflict risk.","South China Sea: artificial islands, sovereignty disputes with the Philippines and Vietnam.","Indian border: regular clashes (Ladakh).","North Korea: an awkward ally."]}
  },
  {
    id:"russie", flag:"🇷🇺", name:{fr:"Russie", en:"Russia"},
    facts:{
      cap:{fr:"Moscou",en:"Moscow"},
      regime:{fr:"Fédération autoritaire à présidence dominante",en:"Authoritarian federation dominated by the presidency"},
      head:{fr:"Vladimir Poutine (président depuis 2000, sauf 2008-2012)",en:"Vladimir Putin (president since 2000, except 2008-2012)"},
      pop:{fr:"≈ 144 millions",en:"≈ 144 million"},
      gdp:{fr:"≈ 2 000 Mds $ (11e mondiale)",en:"≈ $2 trillion (world #11)"},
      army:{fr:"≈ 1,1-1,3 M d'actifs, arsenal nucléaire le plus vaste du monde",en:"≈ 1.1-1.3M active troops, the world's largest nuclear arsenal"},
      alliances:{fr:"OTSC (ex-URSS), BRICS, partenariat avec la Chine, influence au Sahel",en:"CSTO (ex-USSR), BRICS, partnership with China, influence in the Sahel"}
    },
    history:{fr:"Empire tsariste puis URSS (1922-1991), superpuissance de la guerre froide. Effondrement soviétique en 1991, chaos des années 1990, remontée en puissance sous Poutine (pétrole, réarmement). Annexation de la Crimée en 2014, invasion à grande échelle de l'Ukraine le 24 février 2022 — plus grand conflit en Europe depuis 1945.",en:"Tsarist empire then the USSR (1922-1991), a Cold War superpower. Soviet collapse in 1991, the chaos of the 1990s, resurgence under Putin (oil, rearmament). Annexation of Crimea in 2014, full-scale invasion of Ukraine on 24 February 2022 — Europe's biggest conflict since 1945."},
    system:{fr:"Poutinisme : contrôle de la justice, des médias, des élections ; opposition broyée (Navalny mort en prison en 2024). Économie largement dirigée par les milieux proches du Kremlin.",en:"Putinism: control of courts, media and elections; the opposition crushed (Navalny died in prison in 2024). An economy largely run by circles close to the Kremlin."},
    economy:{fr:"Dépendante du gaz et du pétrole (avant-guerre : 40 % du gaz importé en Europe venait de Russie). Sanctions massives depuis 2022, réorientation des ventes vers la Chine et l'Inde, économie militarisée.",en:"Dependent on gas and oil (pre-war: 40% of Europe's imported gas came from Russia). Massive sanctions since 2022, sales redirected to China and India, a militarised economy."},
    relations:{fr:["Ukraine : guerre totale, objectifs d'annexion (Crimée, Donbass, 4 oblasts revendiqués en 2022).","Chine : « amitié sans limites », dépendance énergétique croissante.","Europe : confrontation ouverte — sabotage, désinformation, cyberattaques attribuées.","Sahel et Afrique : présence par le groupe Wagner/Africa Corps, coups d'État en sa faveur.","Moyen-Orient : soutien à Bachar el-Assad (chute en 2024, recul stratégique)."],en:["Ukraine: all-out war, annexation goals (Crimea, Donbas, 4 claimed oblasts in 2022).","China: a 'no-limits friendship', growing energy dependence.","Europe: open confrontation — sabotage, disinformation, attributed cyberattacks.","Sahel and Africa: presence via Wagner/Africa Corps, coups favouring it.","Middle East: backed Bashar al-Assad (his 2024 fall, a strategic retreat)."]},
    hotspots:{fr:["Ukraine : front principal, menace nucléaire récurrente du Kremlin.","Pays baltes et Moldavie : tensions et pression permanente.","Caucase : influence contestée en Arménie, Géorgie."],en:["Ukraine: the main front, recurring Kremlin nuclear threats.","Baltics and Moldova: tensions and permanent pressure.","Caucasus: contested influence in Armenia, Georgia."]}
  },
  {
    id:"ue", flag:"🇪🇺", name:{fr:"Union européenne", en:"European Union"},
    facts:{
      cap:{fr:"Bruxelles (sièges principaux)",en:"Brussels (main seats)"},
      regime:{fr:"Union de 27 États démocratiques (marché unique, monnaie commune partielle)",en:"Union of 27 democratic states (single market, partial common currency)"},
      head:{fr:"Commission : Ursula von der Leyen ; Conseil : António Costa",en:"Commission: Ursula von der Leyen; Council: António Costa"},
      pop:{fr:"≈ 449 millions",en:"≈ 449 million"},
      gdp:{fr:"≈ 18 000 Mds $ (collectif)",en:"≈ $18 trillion (collective)"},
      army:{fr:"Pas d'armée commune ; forces nationales, OTAN pour la défense, aide militaire à l'Ukraine",en:"No common army; national forces, NATO for defence, military aid to Ukraine"},
      alliances:{fr:"OTAN (22 membres sur 27), partenariats Cotonou, association Ukraine/Moldavie/Balkans",en:"NATO (22 of 27 members), Cotonou partnerships, association with Ukraine/Moldova/Balkans"}
    },
    history:{fr:"Née de la réconciliation franco-allemande (CECA 1951, traité de Rome 1957), élargie à 27 États, passe à l'euro en 1999-2002 (20 pays). Chocs successifs : crise de l'euro 2010, Brexit 2016-2020, Covid 2020, guerre en Ukraine 2022 qui la pousse à revoir sa défense et son énergie.",en:"Born of Franco-German reconciliation (ECSC 1951, Treaty of Rome 1957), enlarged to 27 states, the euro in 1999-2002 (20 countries). Successive shocks: the 2010 euro crisis, Brexit 2016-2020, Covid 2020, the 2022 Ukraine war pushing it to rethink defence and energy."},
    system:{fr:"Construction supranationale unique : Commission (exécutive), Parlement élu, Conseil des États, Cour de justice. Décisions à l'unanimité en politique étrangère et fiscale — ce qui rend la puissance commune lente et fragile.",en:"A unique supranational construction: Commission (executive), elected Parliament, Council of states, Court of Justice. Unanimity on foreign and fiscal policy — making common power slow and fragile."},
    economy:{fr:"Premier marché intérieur du monde, géant du commerce et de la régulation (« effet Bruxelles » sur les normes). Faiblesses : dépendance énergétique, retard technologique, démographie, fragmentation industrielle et militaire.",en:"The world's largest single market, a giant of trade and regulation ('the Brussels effect' on standards). Weaknesses: energy dependence, technology lag, demographics, industrial and military fragmentation."},
    relations:{fr:["États-Unis : allié historique, mais frictions commerciales et sur l'OTAN.","Chine : « partenaire, concurrent, rival systémique » — la formule officielle.","Royaume-Uni : relation réécrite après le Brexit.","Ukraine : statut de candidat, milliards d'aide, sanctions contre la Russie.","Afrique et Turquie : migration et énergie comme dossiers brûlants."],en:["United States: historic ally, but trade and NATO frictions.","China: 'partner, competitor, systemic rival' — the official formula.","United Kingdom: a relationship rewritten after Brexit.","Ukraine: candidate status, billions in aid, sanctions on Russia.","Africa and Turkey: migration and energy as burning files."]},
    hotspots:{fr:["Ukraine : soutien sans précédent, débat sur les garanties de sécurité.","Migration : pression politique interne majeure.","Règle de droit : tensions avec la Hongrie.","Balkans : poudrière Serbie-Kosovo."],en:["Ukraine: unprecedented support, the debate on security guarantees.","Migration: a major internal political pressure.","Rule of law: friction with Hungary.","Balkans: the Serbia-Kosovo powder keg."]}
  },
  {
    id:"inde", flag:"🇮🇳", name:{fr:"Inde", en:"India"},
    facts:{
      cap:{fr:"New Delhi",en:"New Delhi"},
      regime:{fr:"Démocratie parlementaire fédérale",en:"Federal parliamentary democracy"},
      head:{fr:"Président Droupadi Murmu ; Premier ministre Narendra Modi",en:"President Droupadi Murmu; PM Narendra Modi"},
      pop:{fr:"≈ 1,43 milliard (1re mondiale)",en:"≈ 1.43 billion (world #1)"},
      gdp:{fr:"≈ 3 900 Mds $ (5e mondiale)",en:"≈ $3.9 trillion (world #5)"},
      army:{fr:"≈ 1,4 M d'actifs, arsenal nucléaire, 3e budget militaire",en:"≈ 1.4M active troops, nuclear arsenal, 3rd defence budget"},
      alliances:{fr:"QUAD avec USA/Japon/Australie, BRICS, OCS — non-alignement « multi-alignement »",en:"QUAD with US/Japan/Australia, BRICS, SCO — 'multi-alignment' instead of non-alignment"}
    },
    history:{fr:"Berceau de civilisations majeures, colonisé par le Royaume-Uni, indépendance en 1947 avec la partition violente Inde/Pakistan. Plus grande démocratie du monde, essor économique continu depuis les années 1990, essai nucléaire 1998. Montée en puissance sous Modi (nationalisme hindou).",en:"Cradle of major civilisations, colonised by the UK, independence in 1947 with the violent India/Pakistan partition. The world's largest democracy, steady economic rise since the 1990s, 1998 nuclear tests. Rising under Modi (Hindu nationalism)."},
    system:{fr:"Fédération de 28 États, Parlement bicaméral, système Westminster. Tensions démocratiques sous Modi : presse et minorités sous pression.",en:"A federation of 28 states, a bicameral parliament, a Westminster system. Democratic tensions under Modi: press and minorities under pressure."},
    economy:{fr:"Croissance la plus forte des grandes économies (~6-7 %/an), géant des services informatiques, pharmaceutical « pharmacie du monde ». Faiblesses : infrastructures, emploi des jeunes, dépendance énergétique importée.",en:"The fastest growth among major economies (~6-7%/yr), an IT services giant, the 'pharmacy of the world'. Weaknesses: infrastructure, youth jobs, imported energy dependence."},
    relations:{fr:["Chine : rival frontière (Himalaya) et économique.","Pakistan : inimitié historique, trois guerres, dossier du Cachemire.","États-Unis : partenariat techno-défense croissant malgré les liens avec Moscou.","Russie : fournisseur historique d'armes et de pétrole pas cher.","Sud global : voix des pays en développement (G20 2023)."],en:["China: a border rival (Himalayas) and economic competitor.","Pakistan: historic enmity, three wars, the Kashmir file.","United States: growing tech-defence partnership despite Moscow ties.","Russia: historic arms supplier and cheap oil provider.","Global South: a voice for developing countries (G20 2023)."]},
    hotspots:{fr:["Cachemire : litige avec le Pakistan, attentats et ripostes récurrents.","Frontière chinoise : accrochages de 2020 au Ladakh, jamais résolus.","Mer d'Arabie/Bengale : surveillance des routes chinoises."],en:["Kashmir: dispute with Pakistan, recurring attacks and reprisals.","Chinese border: 2020 Ladakh clashes, never resolved.","Arabian/Bengal seas: watching Chinese routes."]}
  },
  {
    id:"uk", flag:"🇬🇧", name:{fr:"Royaume-Uni", en:"United Kingdom"},
    facts:{
      cap:{fr:"Londres",en:"London"},
      regime:{fr:"Monarchie parlementaire",en:"Parliamentary monarchy"},
      head:{fr:"Roi Charles III ; Premier ministre Keir Starmer (depuis 2024)",en:"King Charles III; PM Keir Starmer (since 2024)"},
      pop:{fr:"≈ 68 millions",en:"≈ 68 million"},
      gdp:{fr:"≈ 3 400 Mds $ (6e mondiale)",en:"≈ $3.4 trillion (world #6)"},
      army:{fr:"≈ 150 000 actifs, arsenal nucléaire (missiles Trident sous-marins)",en:"≈ 150,000 active troops, nuclear arsenal (submarine-launched Trident)"},
      alliances:{fr:"OTAN (membre fondateur), AUKUS, Five Eyes, Commonwealth, « relation spéciale » USA",en:"NATO (founding member), AUKUS, Five Eyes, Commonwealth, the US 'special relationship'"}
    },
    history:{fr:"Premier empire mondial (un quart de la planète), déclin au XXe siècle, victoire de 1945 avec les Alliés. Décolonisation massive, entrée dans la CEE en 1973, Brexit voté en 2016 et effectif en 2020. Redéfinition de son rôle mondial depuis.",en:"The first global empire (a quarter of the planet), 20th-century decline, victory in 1945 with the Allies. Mass decolonisation, EEC entry in 1973, Brexit voted in 2016, effective 2020. Redefining its global role ever since."},
    system:{fr:"Monarchie symbolique, Parlement souverain (Communes/Dames/Lords), scrutin majoritaire. Devolution en Écosse, Pays de Galles, Irlande du Nord. Débats récurrents sur l'indépendance écossaise et le statut de l'Irlande du Nord.",en:"A symbolic monarchy, a sovereign parliament (Commons/Lords), first-past-the-post voting. Devolution in Scotland, Wales, Northern Ireland. Recurring debates on Scottish independence and Northern Ireland's status."},
    economy:{fr:"Finance mondiale (City de Londres), services, assurance, universités. Le Brexit a réduit le commerce avec l'UE, premier partenaire. Inflation et faible croissance sont les défis récents.",en:"World finance (the City of London), services, insurance, universities. Brexit cut trade with the EU, its biggest partner. Inflation and low growth are the recent challenges."},
    relations:{fr:["États-Unis : « relation spéciale », renseignement (Five Eyes), AUKUS sous-marins.","Europe : relation apaisée mais à recadrer après le Brexit.","Ukraine : soutien militaire parmi les plus fermes.","Commonwealth : réseau mondial d'influence."],en:["United States: the 'special relationship', intelligence (Five Eyes), AUKUS submarines.","Europe: a calmer relationship being rebuilt after Brexit.","Ukraine: among the firmest military support.","Commonwealth: a worldwide network of influence."]},
    hotspots:{fr:["Irlande du Nord : protocole post-Brexit, fragile paix du Vendredi saint.","Écosse : question référendaire.","Gibraltar : litiges frontaliers avec l'Espagne."],en:["Northern Ireland: the post-Brexit protocol, the fragile Good Friday peace.","Scotland: the referendum question.","Gibraltar: border disputes with Spain."]}
  },
  {
    id:"japon", flag:"🇯🇵", name:{fr:"Japon", en:"Japan"},
    facts:{
      cap:{fr:"Tokyo",en:"Tokyo"},
      regime:{fr:"Monarchie parlementaire",en:"Parliamentary monarchy"},
      head:{fr:"Empereur Naruhito ; Premier ministre (rotation fréquente)",en:"Emperor Naruhito; PM (frequent turnover)"},
      pop:{fr:"≈ 124 millions (déclin rapide)",en:"≈ 124 million (rapid decline)"},
      gdp:{fr:"≈ 4 200 Mds $ (4e mondiale)",en:"≈ $4.2 trillion (world #4)"},
      army:{fr:"Forces d'autodéfense ≈ 250 000, budget militaire en forte hausse, allié US (parapluie nucléaire)",en:"Self-Defence Forces ≈ 250,000, sharply rising defence budget, US ally (nuclear umbrella)"},
      alliances:{fr:"Traité de sécurité USA-Japon (1960), QUAD, G7",en:"US-Japan Security Treaty (1960), QUAD, G7"}
    },
    history:{fr:"Empire expansionniste vaincu en 1945, seules bombes atomiques de l'histoire (Hiroshima, Nagasaki), constitution pacifiste imposée par les États-Unis. Miracle économique des années 1980, décennies de stagnation depuis 1990. Réarmement progressif face à la Chine et à la Corée du Nord.",en:"An expansionist empire defeated in 1945, the only atomic bombs in history (Hiroshima, Nagasaki), a pacifist constitution imposed by the US. The 1980s economic miracle, decades of stagnation since 1990. Gradual rearmament in the face of China and North Korea."},
    system:{fr:"Démocratie parlementaire stable, dominée de longues années par le PLD (parti libéral-démocrate). Empereur symbolique. Article 9 de la constitution : renonciation à la guerre.",en:"A stable parliamentary democracy, long dominated by the LDP. A symbolic emperor. Article 9 of the constitution renounces war."},
    economy:{fr:"3e-4e économie mondiale, champion de l'industrie (automobile, robotique, optique, semi-conducteurs de niche). Vieillissement extrême, dette publique > 250 % du PIB, mais société très stable.",en:"The 3rd-4th world economy, an industrial champion (cars, robotics, optics, niche semiconductors). Extreme ageing, public debt above 250% of GDP, yet a very stable society."},
    relations:{fr:["États-Unis : pilier de sa sécurité, 50 000 soldats américains stationnés.","Chine : rivalité historique et territoriale (îles Senkaku).","Corée du Nord : menaces balistiques directes.","Russie : litige des Kouriles, aucun traité de paix depuis 1945.","Corée du Sud : rapprochement récent sous impulsion américaine."],en:["United States: the pillar of its security, 50,000 US troops stationed.","China: historic and territorial rivalry (Senkaku islands).","North Korea: direct ballistic threats.","Russia: the Kuril dispute, no peace treaty since 1945.","South Korea: recent rapprochement driven by the US."]},
    hotspots:{fr:["Taïwan : une urgence japonaise (îles proches, dont Yonaguni à 110 km).","Senkaku : patrouilles chinoises quotidiennes.","Energie : dépendance totale aux importations depuis Fukushima (2011)."],en:["Taiwan: a Japanese emergency (nearby islands, Yonaguni 110 km away).","Senkaku: daily Chinese patrols.","Energy: total import dependence since Fukushima (2011)."]}
  },
  {
    id:"bresil", flag:"🇧🇷", name:{fr:"Brésil", en:"Brazil"},
    facts:{
      cap:{fr:"Brasilia",en:"Brasília"},
      regime:{fr:"République fédérale présidentielle",en:"Federal presidential republic"},
      head:{fr:"Lula (président, depuis 2023)",en:"Lula (president, since 2023)"},
      pop:{fr:"≈ 216 millions",en:"≈ 216 million"},
      gdp:{fr:"≈ 2 200 Mds $",en:"≈ $2.2 trillion"},
      army:{fr:"≈ 360 000 actifs, plus grande armée d'Amérique latine",en:"≈ 360,000 active troops, Latin America's largest army"},
      alliances:{fr:"BRICS, Mercosur, ONU (candidat permanent espéré)",en:"BRICS, Mercosur, UN (aspiring permanent member)"}
    },
    history:{fr:"Colonie portugaise, empire puis république, dictature militaire 1964-1985, démocratie depuis. Puissance régionale et voix du Sud global : G20, BRICS, candidature répétée à un siège permanent au Conseil de sécurité.",en:"A Portuguese colony, then empire and republic, military dictatorship 1964-1985, democracy since. A regional power and voice of the Global South: G20, BRICS, repeated bids for a permanent Security Council seat."},
    system:{fr:"Démocratie bruyante et polarisée (Lula contre Bolsonaro), Congrès fragmenté. Émeutes du 8 janvier 2023 après la défaite de Bolsonaro, procédures judiciaires en cours.",en:"A noisy, polarised democracy (Lula vs Bolsonaro), a fragmented Congress. The 8 January 2023 riots after Bolsonaro's defeat, ongoing court cases."},
    economy:{fr:"Géant agricole (soja, bœuf, café, sucre), minerais, pétrole offshore (Petrobras). Inégalités fortes, déforestation amazonienne comme enjeu mondial.",en:"An agricultural giant (soy, beef, coffee, sugar), minerals, offshore oil (Petrobras). High inequality, Amazon deforestation as a global issue."},
    relations:{fr:["Amérique latine : leader du Mercosur, méfiance envers l'interventionnisme américain.","Chine : premier client commercial.","États-Unis : relations fonctionnelles, désaccords climatiques et géopolitiques.","Russie/Ukraine : neutralité affichée, médiation proposée avec la Chine."],en:["Latin America: Mercosur leader, wary of US interventionism.","China: its biggest trade customer.","United States: functional ties, climate and geopolitical disagreements.","Russia/Ukraine: declared neutrality, mediation proposed with China."]},
    hotspots:{fr:["Amazonie : souveraineté revendiquée vs pression climatique internationale.","Venezuela : voisin instable, millions de réfugiés."],en:["The Amazon: claimed sovereignty vs international climate pressure.","Venezuela: an unstable neighbour, millions of refugees."]}
  },
  {
    id:"turquie", flag:"🇹🇷", name:{fr:"Turquie", en:"Turkey"},
    facts:{
      cap:{fr:"Ankara",en:"Ankara"},
      regime:{fr:"République présidentielle (hybride autoritaire)",en:"Presidential republic (authoritarian hybrid)"},
      head:{fr:"Recep Tayyip Erdoğan (depuis 2003/2014)",en:"Recep Tayyip Erdoğan (since 2003/2014)"},
      pop:{fr:"≈ 85 millions",en:"≈ 85 million"},
      gdp:{fr:"≈ 1 100 Mds $",en:"≈ $1.1 trillion"},
      army:{fr:"2e armée de l'OTAN en effectifs, ≈ 350 000 actifs",en:"NATO's 2nd largest army, ≈ 350,000 active troops"},
      alliances:{fr:"OTAN (1952), candidate UE (gelée), OCS (partenaire)",en:"NATO (1952), EU candidate (frozen), SCO (partner)"}
    },
    history:{fr:"Héritière de l'empire ottoman, république laïque fondée par Atatürk en 1923. Membre stratégique de l'OTAN pendant la guerre froide. Sous Erdoğan : dérive autoritaire, néo-ottomanisme, politique étrangère plus indépendante et imprévisible.",en:"Heir to the Ottoman empire, a secular republic founded by Atatürk in 1923. A strategic NATO member in the Cold War. Under Erdoğan: authoritarian drift, neo-Ottomanism, a more independent and unpredictable foreign policy."},
    system:{fr:"République présidentielle depuis le référendum de 2017 : pouvoir concentré sur Erdoğan. Justice et médias sous contrôle. Grande diaspora en Europe.",en:"A presidential republic since the 2017 referendum: power concentrated in Erdoğan. Courts and media under control. A large diaspora in Europe."},
    economy:{fr:"Économie industrielle dynamique (textile, automobile, armement — drones Bayraktar) mais inflation chronique (> 50 % à certains moments) et monnaie volatile.",en:"A dynamic industrial economy (textiles, cars, defence — Bayraktar drones) but chronic inflation (above 50% at times) and a volatile currency."},
    relations:{fr:["Russie : partenaire énergétique et diplomatique malgré l'OTAN (drones, médiation céréales).","UE : candidature gelée, chantage aux migrants utilisé régulièrement.","USA : frictions (S-400 russes achetés, F-35 refusés).","Syrie/Moyen-Orient : intervention contre le PYD kurde, influence en Libye et Somalie."],en:["Russia: an energy and diplomatic partner despite NATO (drones, grain mediation).","EU: frozen candidacy, the migrant lever used regularly.","US: frictions (Russian S-400s bought, F-35s denied).","Syria/Middle East: intervention against Kurdish PYD, influence in Libya and Somalia."]},
    hotspots:{fr:["Kurdes : conflit interne et transfrontalier permanent.","Mer Égée et Chypre : tensions avec la Grèce.","Caucase : alliée de l'Azerbaïdjan (Haut-Karabakh)."],en:["Kurds: a permanent internal and cross-border conflict.","Aegean Sea and Cyprus: tensions with Greece.","Caucasus: allied to Azerbaijan (Nagorno-Karabakh)."]}
  },
  {
    id:"iran", flag:"🇮🇷", name:{fr:"Iran", en:"Iran"},
    facts:{
      cap:{fr:"Téhéran",en:"Tehran"},
      regime:{fr:"République islamique (théocratie)",en:"Islamic Republic (theocracy)"},
      head:{fr:"Guide suprême Ali Khamenei ; président Pezeshkian (2024)",en:"Supreme Leader Ali Khamenei; President Pezeshkian (2024)"},
      pop:{fr:"≈ 89 millions",en:"≈ 89 million"},
      gdp:{fr:"≈ 400 Mds $ (sous sanctions)",en:"≈ $400 billion (under sanctions)"},
      army:{fr:"≈ 600 000 dont gardiens de la Révolution ; drones et missiles massifs ; programme nucléaire contesté",en:"≈ 600,000 incl. Revolutionary Guards; massive drones and missiles; a contested nuclear programme"},
      alliances:{fr:"« Axe de résistance » : Hezbollah, Houtis, milices en Irak et Syrie ; partenariat avec la Russie et la Chine",en:"The 'axis of resistance': Hezbollah, Houthis, militias in Iraq and Syria; partnership with Russia and China"}
    },
    history:{fr:"Empire perse millénaire, nationalisme sous Mossadegh (renversé par un coup d'État soutenu par l'Ouest en 1953), révolution islamique de 1979 qui renverse le chah. Depuis : guerre Iran-Irak 1980-88, confrontation permanente avec les États-Unis et Israël, sanctions, mouvement national (2019, 2022-2023 après la mort de Mahsa Amini).",en:"A millennia-old Persian empire, nationalism under Mossadegh (toppled by a Western-backed coup in 1953), the 1979 Islamic revolution that overthrew the Shah. Since: the 1980-88 Iran-Iraq war, permanent confrontation with the US and Israel, sanctions, national protest movements (2019, 2022-23 after Mahsa Amini's death)."},
    system:{fr:"Théocratie : le Guide suprême domine tout, président et parlement filtrés par le Conseil des gardiens. Moral police, censure, répression des manifestations.",en:"A theocracy: the Supreme Leader rules all, the president and parliament filtered by the Guardian Council. Morality police, censorship, protest crackdowns."},
    economy:{fr:"Pétrole et gaz immenses, mais étranglée par les sanctions américaines depuis 2018. Inflation galopante, économie souterraine, fuite des cerveaux.",en:"Immense oil and gas, but strangled by US sanctions since 2018. Runaway inflation, a shadow economy, brain drain."},
    relations:{fr:["Israël : ennemi existentiel — guerre de l'ombre, puis échanges de frappes directs depuis 2024.","États-Unis : dossier nucléaire (JCPOA de 2015 abandonné par Trump en 2018).","Russie : allié de circonstance (drones Shahed pour Moscou).","Chine : acheteur principal de pétrole sanctionné.","Arabie saoudite : rétablissement des liens en 2023 via la Chine."],en:["Israel: an existential enemy — shadow war, then direct strikes exchanged since 2024.","United States: the nuclear file (the 2015 JCPOA abandoned by Trump in 2018).","Russia: an ally of circumstance (Shahed drones for Moscow).","China: the main buyer of sanctioned oil.","Saudi Arabia: ties restored in 2023 via China."]},
    hotspots:{fr:["Nucléaire : enrichissement proche du seuil militaire, frappes israélo-américaines 2025 sur les sites.","Golfe : menaces sur le détroit d'Ormuz.","Proxies : Hezbollah libanais, Houtis yéménites, milices irakiennes."],en:["Nuclear: enrichment near the military threshold, 2025 Israeli-American strikes on the sites.","Gulf: threats to the Strait of Hormuz.","Proxies: Lebanese Hezbollah, Yemeni Houthis, Iraqi militias."]}
  },
  {
    id:"israel", flag:"🇮🇱", name:{fr:"Israël", en:"Israel"},
    facts:{
      cap:{fr:"Jérusalem (contesté) — ambassades la plupart à Tel Aviv",en:"Jerusalem (disputed) — most embassies in Tel Aviv"},
      regime:{fr:"Démocratie parlementaire",en:"Parliamentary democracy"},
      head:{fr:"Président Isaac Herzog ; Premier ministre Benyamin Nétanyahou",en:"President Isaac Herzog; PM Benjamin Netanyahu"},
      pop:{fr:"≈ 9,8 millions",en:"≈ 9.8 million"},
      gdp:{fr:"≈ 510 Mds $",en:"≈ $510 billion"},
      army:{fr:"Tsahal ≈ 170 000 actifs + réserves massives ; armement US ; arsenal nucléaire non déclaré",en:"IDF ≈ 170,000 active + massive reserves; US equipment; an undeclared nuclear arsenal"},
      alliances:{fr:"États-Unis (3,8 Mds $/an d'aide militaire), Accords d'Abraham (EAU, Bahreïn, Maroc)",en:"United States ($3.8bn/yr in military aid), Abraham Accords (UAE, Bahrain, Morocco)"}
    },
    history:{fr:"Fondé en 1948 après la Shoah et le plan de partage de l'ONU, guerre immédiate avec les voisins arabes. Victoires de 1967 (Cisjordanie, Gaza, Golan, Jérusalem-Est occupées depuis) et 1973. Paix avec l'Égypte (1979) et la Jordanie (1994). Conflit permanent avec les Palestiniens, guerres à Gaza à répétition, guerre majeure après l'attaque du Hamas le 7 octobre 2023.",en:"Founded in 1948 after the Holocaust and the UN partition plan, immediately at war with its Arab neighbours. The victories of 1967 (West Bank, Gaza, Golan, East Jerusalem occupied since) and 1973. Peace with Egypt (1979) and Jordan (1994). Perpetual conflict with the Palestinians, repeated Gaza wars, a major war after Hamas's 7 October 2023 attack."},
    system:{fr:"Démocratie parlementaire fragmentée en une myriade de partis, coalition droite-religieuse sous Nétanyahou. Réforme judiciaire contestée en 2023. Condamnations internationales sur la conduite de la guerre et les colonies.",en:"A parliamentary democracy fragmented into a myriad of parties, a right-religious coalition under Netanyahu. The contested 2023 judicial reform. International condemnation over the conduct of the war and the settlements."},
    economy:{fr:"« Nation startup » : high-tech, cyber, armement, dessalement. Coût de la guerre en croissance, appel de réservistes massif, dégradation de l'image internationale.",en:"A 'startup nation': high-tech, cyber, defence, desalination. A growing cost of war, massive reserve call-ups, a degrading international image."},
    relations:{fr:["États-Unis : soutien militaire et diplomatique central, frictions sous Biden puis Trump.","Palestine : occupation, blocus de Gaza, colonisation en Cisjordanie — cœur du conflit.","Iran : confrontation directe (frappes mutuelles depuis 2024).","Monarchies du Golfe : normalisation (Accords d'Abraham) gelée par la guerre de Gaza.","Turquie, Égypte, Jordanie : relations difficiles mais maintenues."],en:["United States: central military and diplomatic backing, frictions under Biden then Trump.","Palestine: occupation, the Gaza blockade, West Bank settlements — the conflict's core.","Iran: direct confrontation (mutual strikes since 2024).","Gulf monarchies: normalisation (Abraham Accords) frozen by the Gaza war.","Turkey, Egypt, Jordan: difficult but maintained relations."]},
    hotspots:{fr:["Gaza : guerre depuis octobre 2023, crise humanitaire majeure.","Cisjordanie : violence record, colonies.","Liban : guerre contre le Hezbollah 2024, cessez-le-feu fragile.","Iran : frappes sur le programme nucléaire."],en:["Gaza: war since October 2023, a major humanitarian crisis.","West Bank: record violence, settlements.","Lebanon: 2024 war against Hezbollah, a fragile ceasefire.","Iran: strikes on the nuclear programme."]}
  },
  {
    id:"arabie", flag:"🇸🇦", name:{fr:"Arabie saoudite", en:"Saudi Arabia"},
    facts:{
      cap:{fr:"Riyad",en:"Riyadh"},
      regime:{fr:"Monarchie absolue",en:"Absolute monarchy"},
      head:{fr:"Roi Salman ; prince héritier Mohammed ben Salmane (MBS)",en:"King Salman; Crown Prince Mohammed bin Salman (MBS)"},
      pop:{fr:"≈ 36 millions",en:"≈ 36 million"},
      gdp:{fr:"≈ 1 100 Mds $",en:"≈ $1.1 trillion"},
      army:{fr:"≈ 250 000 actifs, armement occidental massif",en:"≈ 250,000 active troops, massive Western weaponry"},
      alliances:{fr:"Coopération du Golfe (CCG), partenariats USA/Chine, OPEP+",en:"Gulf Cooperation Council, US/China partnerships, OPEC+"}
    },
    history:{fr:"Royaume fondé en 1932 par la dynastie Saoud, gardien des lieux saints de l'islam (La Mecque, Médine). Puissance pétrolière mondiale depuis les années 1960, pivot sunnite face à l'Iran. Transformation accélérée sous MBS (Vision 2030, mégaprojet Néom).",en:"A kingdom founded in 1932 by the Saud dynasty, custodian of Islam's holiest sites (Mecca, Medina). A world oil power since the 1960s, the Sunni pivot against Iran. Rapid transformation under MBS (Vision 2030, Neom)."},
    system:{fr:"Monarchie absolue : loi coranique (charia), pas de parlement élu, répression des dissidents (affaire Khashoggi 2018). Société en rapide évolution (droits des femmes partiels, divertissement, tourisme).",en:"An absolute monarchy: sharia law, no elected parliament, suppression of dissidents (the 2018 Khashoggi affair). A rapidly changing society (partial women's rights, entertainment, tourism)."},
    economy:{fr:"Deuxième réserve de pétrole au monde, chef de file de l'OPEP+. Diversification forcée : fonds souverain PIF, mégaprojets, sport (football, boxe), future ville Néom.",en:"The world's second-largest oil reserves, OPEC+ leader. Forced diversification: the PIF sovereign fund, megaprojects, sport (football, boxing), the future city of Neom."},
    relations:{fr:["États-Unis : partenariat sécuritaire historique, tiédi.","Iran : rivalité sunnite/chite, relations rétablies en 2023.","Chine : partenaire commercial n°1, achats d'armes russes/iraniennes évités.","Yémen : guerre contre les Houtis depuis 2015, retrait progressif.","Israël : normalisation en négociation, suspendue par la guerre de Gaza."],en:["United States: a historic security partnership, now cooler.","Iran: Sunni/Shia rivalry, ties restored in 2023.","China: its top trade partner, Russian/Iranian arms purchases avoided.","Yemen: war against the Houthis since 2015, a gradual withdrawal.","Israel: normalisation under negotiation, suspended by the Gaza war."]},
    hotspots:{fr:["Yémen : missile et drones houtis vers son territoire.","Transition énergétique : son modèle dépend du pétrole.","Succession : tout dépend de MBS."],en:["Yemen: Houthi missiles and drones against its territory.","Energy transition: its model depends on oil.","Succession: everything hinges on MBS."]}
  }
];
