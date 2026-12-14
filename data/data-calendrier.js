/* CALENDRIER DE LA DIPLOMATIE ET GÉOPOLITIQUE — sommets, élections, conférences, réunions.
   Dates vérifiées en ligne (sources : gouvernement français, ONU/UNFCCC, OTAN, presse internationale).
   Actualisé à chaque publication : le site se recharge automatiquement chaque heure (version.txt). */
const CALENDRIER_DIPLO = [
  /* ===== 2026 (récent / vérifié) ===== */
  {date:"2026-01-19", fin:"2026-01-23", type:"Économie", titre:"Forum économique mondial de Davos", lieu:"Davos, Suisse", desc:"Le rendez-vous annuel des élites économiques et politiques : 2 800+ dirigeants, « Collaboration à l'ère de l'intelligence »."},
  {date:"2026-02-13", fin:"2026-02-15", type:"Sécurité", titre:"Conférence de Munich sur la sécurité", lieu:"Munich, Allemagne", desc:"La plus grande conférence de sécurité au monde : OTAN, Ukraine, Moyen-Orient, IA et défense au programme."},
  {date:"2026-04-01", type:"Économie", titre:"Réunions de printemps FMI et Banque mondiale", lieu:"Washington, États-Unis", desc:"Gouverneurs des banques centrales et ministres des Finances du FMI et de la BM : dette, taux, croissance mondiale."},
  {date:"2026-06-15", fin:"2026-06-17", type:"Sommet", titre:"Sommet du G7 d'Évian", lieu:"Évian-les-Bains, France", desc:"53e sommet du G7 organisé par la présidence française (23 ans après Évian 2003) : Ukraine, commerce, IA, Indo-Pacifique. Hôtel Royal, Haute-Savoie."},
  {date:"2026-07-07", fin:"2026-07-08", type:"Sécurité", titre:"Sommet de l'OTAN d'Ankara", lieu:"Ankara, Turquie", desc:"36e sommet de l'OTAN, le deuxième organisé par la Turquie après Istanbul 2004 : financement de la défense (objectif 5 % du PIB), soutien à l'Ukraine, aile Est."},
  {date:"2026-09-12", fin:"2026-09-13", type:"Sommet", titre:"18e sommet des BRICS", lieu:"New Delhi, Inde", desc:"Sous présidence indienne : 11 membres de plein droit (Brésil, Russie, Inde, Chine, Afrique du Sud, Égypte, Éthiopie, Indonésie, Iran, Arabie saoudite, EAU). Déclaration sans mention des États-Unis malgré les tensions commerciales."},
  {date:"2026-09-21", type:"ONU", titre:"Assemblée générale de l'ONU — débat général (81e session)", lieu:"New York, États-Unis", desc:"Le grand-messe diplomatique mondial : chefs d'État et de gouvernement du monde entier pendant une semaine de discours et de rencontres en marge."},
  {date:"2026-10-04", type:"Élection", titre:"Élection présidentielle brésilienne (1er tour)", lieu:"Brésil", desc:"Lula (72-81 ans, rééligible) vs la droite et Bolsonaro inéligible : enjeu pour l'Amazonie, les BRICS et l'équilibre latino-américain."},
  {date:"2026-10-25", type:"Élection", titre:"Élection présidentielle brésilienne (2e tour)", lieu:"Brésil", desc:"Second tour si nécessaire (le 1er tour n'a quasiment jamais départagé depuis 1994)."},
  {date:"2026-11-09", fin:"2026-11-20", type:"Climat", titre:"COP31 — conférence climat de l'ONU", lieu:"Antalya, Turquie", desc:"31e conférence des parties à la convention climat (UNFCCC), organisée par la Turquie : mise en œuvre du pacte des Parties de Bakou, financement climatique, transition hors des fossiles."},
  {date:"2026-12-14", fin:"2026-12-15", type:"Sommet", titre:"Sommet du G20 de Miami", lieu:"Trump National Doral, Floride, États-Unis", desc:"21e sommet du G20 sous présidence américaine, au club de golf du président Trump. L'Afrique du Sud exclue à l'invitation. L'UE (Costa, von der Leyen) y a rencontré Xi Jinping en marge."},

  /* ===== 2027 (annoncés / récurrents) ===== */
  {date:"2027-01-18", fin:"2027-01-22", type:"Économie", titre:"Forum économique mondial de Davos", lieu:"Davos, Suisse", desc:"Édition 2027 : IA, géoéconomie, fragmentation du monde."},
  {date:"2027-02-12", fin:"2027-02-14", type:"Sécurité", titre:"Conférence de Munich sur la sécurité", lieu:"Munich, Allemagne", desc:"63e édition : l'état de la sécurité transatlantique, la guerre en Ukraine, l'Indo-Pacifique."},
  {date:"2027-04-18", type:"Élection", titre:"Élection présidentielle française (1er tour)", lieu:"France", desc:"Le scrutin le plus suivi d'Europe : succession de Macron, entre RN (Bardella), gauche et centre. Dates fixées par le Conseil des ministres du 1er juillet 2026."},
  {date:"2027-05-02", type:"Élection", titre:"Élection présidentielle française (2e tour)", lieu:"France", desc:"Second tour — un nouveau président prend ses fonctions mi-mai pour 5 ans."},
  {date:"2027-04-16", fin:"2027-04-18", type:"Économie", titre:"Réunions de printemps FMI et Banque mondiale", lieu:"Washington, États-Unis", desc:"Dette des pays en développement, taux directeurs, commerce mondial."},
  {date:"2027-07-08", fin:"2027-07-09", type:"Économie", titre:"Réunion du G20 Finances (ministres et banques centrales)", lieu:"Édimbourg, Royaume-Uni", desc:"Première réunion majeure de la présidence britannique du G20."},
  {date:"2027-09-21", type:"ONU", titre:"Assemblée générale de l'ONU — débat général (82e session)", lieu:"New York, États-Unis", desc:"Session ordinaire ouverte le mardi de la 3e semaine de septembre (règle onusienne) ; débat général dans la foulée."},
  {date:"2027-09-12", fin:"2027-09-13", type:"Sommet", titre:"19e sommet des BRICS (présidence chinoise)", lieu:"Chine", desc:"La Chine prend la présidence tournante des BRICS pour 2027 après l'Inde."},
  {date:"2027-11-27", fin:"2027-11-28", type:"Sommet", titre:"Sommet du G20 de Manchester", lieu:"Manchester, Royaume-Uni", desc:"22e sommet du G20 : première présidence britannique depuis Londres 2009, annoncée le 23 septembre 2026 (Manchester Central). Priorité : économie mondiale et développement."},
  {date:"2027-11-08", fin:"2027-11-19", type:"Climat", titre:"COP32 — conférence climat de l'ONU", lieu:"Addis-Abeba, Éthiopie", desc:"Première COP d'une présidence africaine depuis l'Égypte (2022) : adaptation, financement, Green Legacy éthiopien. Première COP en Afrique subsaharienne de l'Est."},

  /* ===== Rendez-vous récurrents (chaque année) ===== */
  {date:"rec-janvier", type:"Recurrent", titre:"Davos — Forum économique mondial", lieu:"Suisse", desc:"Chaque mi-janvier : 1re rencontre mondiale de l'année."},
  {date:"rec-fevrier", type:"Recurrent", titre:"Conférence de Munich sur la sécurité", lieu:"Allemagne", desc:"Chaque mi-février : le « Davos de la défense »."},
  {date:"rec-mars", type:"Recurrent", titre:"Réunion arabe (sommet de la Ligue arabe)", lieu:"Moyen-Orient", desc:"Chaque printemps : sommet annuel des 22 États de la Ligue arabe."},
  {date:"rec-avril", type:"Recurrent", titre:"Réunions de printemps du FMI et de la Banque mondiale", lieu:"Washington", desc:"Chaque avril."},
  {date:"rec-mai", type:"Recurrent", titre:"Assemblée annuelle de la Banque africaine de développement", lieu:"Afrique", desc:"Chaque mai : développement du continent."},
  {date:"rec-juin", type:"Recurrent", titre:"Sommet du G7 (tournant)", lieu:"Variable", desc:"Chaque juin : Canada 2025, France 2026 (Évian), États-Unis 2027."},
  {date:"rec-juillet", type:"Recurrent", titre:"Sommet de l'OTAN (années de sommet)", lieu:"Variable", desc:"La Haye 2025, Ankara 2026, sommet en 2027 : le format et le lieu varient."},
  {date:"rec-septembre", type:"Recurrent", titre:"Assemblée générale de l'ONU", lieu:"New York", desc:"Chaque 3e semaine de septembre : débat général des chefs d'État."},
  {date:"rec-octobre", type:"Recurrent", titre:"Réunions annuelles du FMI et de la Banque mondiale", lieu:"Washington", desc:"Chaque octobre."},
  {date:"rec-novembre", type:"Recurrent", titre:"COP climat (UNFCCC)", lieu:"Variable", desc:"Chaque novembre : Antalya 2026, Addis-Abeba 2027."},
  {date:"rec-decembre", type:"Recurrent", titre:"Sommet du G20 (tournant)", lieu:"Variable", desc:"Chaque fin d'année : Miami 2026 (Doral), Manchester 2027."}
];
