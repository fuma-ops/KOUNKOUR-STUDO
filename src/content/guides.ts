// Guides de préparation (contenu éditorial propre à KounKour), utilisés par l'application
// (GuidePage) et par le rendu serveur (api/_lib/seo.ts). Rédigés à partir des textes
// officiels cités et des arrêtés de concours lus chaque jour ; aucune règle n'est inventée :
// quand une règle varie d'un concours à l'autre, le guide le dit et renvoie à l'avis.
// Français et arabe : guideText(g, lang) renvoie la bonne version.

export interface GuideSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}
export interface GuideText {
  title: string;
  description: string;
  sections: GuideSection[];
  links: { href: string; text: string }[];
}
export interface Guide extends GuideText {
  slug: string;
  updatedAt: string;
  ar: GuideText; // version arabe (rédaction propre, pas une traduction mot à mot)
}

export const GUIDES_PATH = '/guides';
export const guidePath = (slug: string) => `${GUIDES_PATH}/${slug}`;

export const GUIDES: Guide[] = [
  {
    slug: 'deroulement-concours-fonction-publique-maroc',
    title: 'Comment se déroule un concours de la fonction publique au Maroc',
    description:
      "Textes officiels, conditions habituelles, grades et échelles, étapes du concours de la publication de l'avis jusqu'aux résultats : le guide pour comprendre un avis de concours avant de candidater.",
    updatedAt: '2026-11-17',
    sections: [
      {
        title: 'Les textes qui encadrent les concours',
        paragraphs: [
          "Le recrutement dans la fonction publique se fait par concours. Les règles générales viennent du statut général de la fonction publique (dahir n° 1-58-008 du 24 février 1958) et du décret n° 2-11-621 du 25 novembre 2011 qui fixe les conditions et les modalités d'organisation des concours de recrutement dans les emplois publics. La circulaire du Chef du gouvernement n° 14/2012 du 19 juin 2012 précise la conduite des concours.",
          "Chaque administration publie ensuite un arrêté, une décision ou un avis propre à son concours. C'est ce texte qui fait foi : nombre de postes, spécialités, diplôme exigé, âge, épreuves, pièces du dossier, mode de dépôt et dates. Pour les communes, provinces et régions, les conditions et programmes des concours sont aussi fixés par l'arrêté du ministre de l'Intérieur n° 1168.24 du 6 mai 2024 ; ces arrêtés le citent dans leur préambule.",
        ],
      },
      {
        title: 'Où trouver les concours',
        paragraphs: [
          "Le portail de l'emploi public (www.emploi-public.ma) publie les avis de concours des administrations, des établissements publics et des collectivités territoriales, avec l'arrêté en pièce jointe. Les listes des candidats convoqués et les résultats y sont aussi publiés : dans la plupart des arrêtés, cette publication vaut convocation. Il faut donc consulter le portail régulièrement après avoir déposé son dossier.",
          "Sur KounKour, chaque concours a sa fiche établie à partir de l'arrêté : vous y retrouvez l'essentiel, le lien vers le texte officiel et le site où candidater.",
        ],
      },
      {
        title: 'Les conditions habituelles',
        bullets: [
          'Nationalité marocaine, jouissance des droits civiques et aptitude physique à exercer la fonction.',
          "Le diplôme exigé pour le grade (décret n° 2-12-90 du 30 avril 2012 relatif aux diplômes exigés pour l'accès aux grades), dans la spécialité demandée par l'avis : une autre spécialité est en général refusée.",
          "Un âge minimum de 18 ans et un âge maximum fixé par l'avis : le plus souvent 40 ans, parfois 45 ans pour certains grades. Les avis prévoient en général un recul de la limite pour les services civils ou militaires validables pour la retraite, dans la limite de 45 ans.",
          "Des postes réservés : la plupart des avis réservent 25 % des postes aux pupilles de la Nation, anciens militaires, anciens combattants et anciens résistants, et 7 % aux personnes en situation de handicap.",
          "Pour les fonctionnaires, l'autorisation de l'administration d'origine pour passer le concours.",
        ],
      },
      {
        title: 'Grade, échelle et diplôme : les correspondances les plus fréquentes',
        paragraphs: ["Ces correspondances reviennent dans la plupart des arrêtés lus par KounKour. Vérifiez toujours le diplôme exact demandé dans l'avis : certains admettent aussi un BTS ou un DUT, d'autres non."],
        bullets: [
          'Technicien 4e grade (échelle 8) : diplôme de technicien de la formation professionnelle ou équivalent.',
          'Technicien 3e grade (échelle 9) : diplôme de technicien spécialisé de la formation professionnelle ou équivalent.',
          'Administrateur 3e grade (échelle 10) : licence (études fondamentales ou professionnelle) ou équivalent.',
          'Administrateur 2e grade (échelle 11) : master, master spécialisé, DESA, DESS ou équivalent.',
          "Ingénieur d'État et architecte 1er grade (échelle 11) : diplôme d'ingénieur d'État ou diplôme d'architecte.",
        ],
      },
      {
        title: 'Les étapes, de l’avis aux résultats',
        bullets: [
          "1. Publication de l'avis et de l'arrêté, avec la date limite de dépôt (souvent 16h30 le dernier jour).",
          '2. Dépôt du dossier : en ligne sur le site indiqué, ou sur place / par courrier selon l’avis.',
          '3. Étude des dossiers et, parfois, présélection (par exemple sur les notes du diplôme ou le profil).',
          '4. Publication de la liste des candidats admis à passer l’écrit : elle vaut convocation dans la plupart des cas.',
          '5. Épreuve écrite, puis publication de la liste des admis à l’oral.',
          '6. Épreuve orale et/ou pratique devant le jury.',
          "7. Résultats définitifs et liste d'attente, puis constitution du dossier administratif de recrutement.",
        ],
      },
      {
        title: 'À quoi ressemblent les épreuves',
        paragraphs: [
          "L'écrit porte le plus souvent sur un sujet général ou des questions à choix multiples (QCM) liés aux missions du poste, à la spécialité ou, pour les collectivités, aux attributions des collectivités territoriales. Exemples relevés dans des arrêtés récents : 3 heures, coefficient 4, pour un technicien de commune ; 1 h 30, coefficient 5, pour un rédacteur judiciaire du ministère de la Justice.",
          "L'oral (ou l'épreuve pratique) est une discussion avec le jury sur des sujets variés et sur la spécialité, pour évaluer l'aptitude à exercer les missions : en général entre 15 et 30 minutes (jusqu'à 45 minutes dans certaines communes), coefficient 3.",
          "Beaucoup d'arrêtés fixent une note éliminatoire (par exemple moins de 5/20) et une note minimale à l'écrit pour passer l'oral (10/20 ou 12/20 selon les avis). Lisez la grille de votre concours dans l'arrêté.",
        ],
      },
      {
        title: 'Les réflexes à prendre',
        bullets: [
          "Lire l'arrêté complet, pas seulement l'annonce : les détails (spécialité exacte, âge, pièces) y sont.",
          "Noter la date ET l'heure limite, et déposer quelques jours avant pour éviter les problèmes de dernière minute.",
          "Ne choisir qu'un seul centre d'examen quand l'avis le demande, et garder une preuve du dépôt (récépissé, capture d'écran, accusé de réception).",
          "Suivre les listes sur www.emploi-public.ma et sur le site de l'administration après le dépôt.",
          "Ne jamais payer pour candidater ni acheter de prétendus « sujets » : la candidature à un concours public est gratuite.",
        ],
      },
    ],
    links: [
      { href: '/concours', text: 'Voir les concours ouverts' },
      { href: '/guides/dossier-candidature-concours-maroc', text: 'Guide : constituer son dossier de candidature' },
      { href: '/guides/reussir-ecrit-oral-concours-maroc', text: "Guide : réussir l'écrit et l'oral" },
    ],
    ar: {
      "title": "كيف تمر مباراة التوظيف في الوظيفة العمومية بالمغرب؟",
      "description": "قبل أن تضع ملفك، افهم الإعلان جيدا: النصوص المنظمة، الشروط المعتادة، الدرجات والسلالم، ومراحل المباراة من نشر الإعلان إلى النتائج.",
      "sections": [
        {
          "title": "النصوص التي تنظم المباريات",
          "paragraphs": [
            "التوظيف في الوظيفة العمومية يتم عن طريق المباراة. القواعد العامة نجدها في النظام الأساسي العام للوظيفة العمومية (الظهير الشريف رقم 1.58.008 الصادر في 24 فبراير 1958)، وفي المرسوم رقم 2.11.621 الصادر في 25 نونبر 2011 الذي يحدد شروط وكيفيات تنظيم مباريات التوظيف في المناصب العمومية. ثم جاء منشور رئيس الحكومة رقم 14/2012 بتاريخ 19 يونيو 2012 ليوضح طريقة تدبير هذه المباريات.",
            "بعد ذلك تُصدر كل إدارة قرارا أو إعلانا خاصا بمباراتها، وهذا النص هو المرجع: عدد المناصب، التخصصات، الشهادة المطلوبة، السن، الاختبارات، الوثائق، طريقة الإيداع والآجال. أما الجماعات والعمالات والأقاليم والجهات، فتخضع أيضا لقرار وزير الداخلية رقم 1168.24 الصادر في 6 ماي 2024، وستجده مذكورا في ديباجة قراراتها."
          ]
        },
        {
          "title": "أين تجد المباريات؟",
          "paragraphs": [
            "بوابة التشغيل العمومي (www.emploi-public.ma) تنشر إعلانات الإدارات والمؤسسات العمومية والجماعات الترابية، ومعها القرار كاملا. وفيها أيضا تُنشر لوائح المدعوين لاجتياز المباراة والنتائج، وأغلب القرارات تنص على أن هذا النشر يعتبر بمثابة استدعاء. لذلك لا تكتف بإيداع ملفك، بل تابع البوابة بانتظام بعده.",
            "في كونكور، لكل مباراة بطاقة مكتوبة انطلاقا من القرار: تجد فيها الأهم، ورابط النص الرسمي، والموقع الذي تترشح عبره."
          ]
        },
        {
          "title": "الشروط التي تتكرر في أغلب الإعلانات",
          "bullets": [
            "الجنسية المغربية، والتمتع بالحقوق الوطنية، والقدرة البدنية على مزاولة المهام.",
            "الشهادة المطلوبة للدرجة (المرسوم رقم 2.12.90 الصادر في 30 أبريل 2012 المتعلق بالشهادات المطلوبة لولوج الدرجات)، وفي التخصص الذي يحدده الإعلان. تخصص آخر يُرفض في الغالب.",
            "سن لا يقل عن 18 سنة، وحد أقصى يحدده الإعلان: غالبا 40 سنة، وأحيانا 45 سنة في بعض الدرجات. وكثير من الإعلانات تسمح بتمديد الحد الأقصى بمدة الخدمات المدنية أو العسكرية القابلة للاحتساب في التقاعد، دون تجاوز 45 سنة.",
            "مناصب محفوظة: أغلب الإعلانات تخصص 25 في المائة من المناصب لمكفولي الأمة وقدماء العسكريين وقدماء المحاربين وقدماء المقاومين، و7 في المائة للأشخاص في وضعية إعاقة.",
            "بالنسبة للموظفين: ترخيص الإدارة الأصلية لاجتياز المباراة."
          ]
        },
        {
          "title": "الدرجة والسلم والشهادة: أكثر الحالات شيوعا",
          "paragraphs": [
            "هذه الحالات تتكرر في أغلب القرارات التي نقرؤها في كونكور. ومع ذلك، تأكد دائما من الشهادة المطلوبة بالضبط في الإعلان: بعض الإعلانات تقبل شهادة التقني العالي أو الدبلوم الجامعي للتكنولوجيا، وبعضها لا يقبلها."
          ],
          "bullets": [
            "تقني من الدرجة الرابعة (السلم 8): دبلوم تقني من مؤسسات التكوين المهني أو ما يعادله.",
            "تقني من الدرجة الثالثة (السلم 9): دبلوم تقني متخصص من مؤسسات التكوين المهني أو ما يعادله.",
            "متصرف من الدرجة الثالثة (السلم 10): الإجازة (في الدراسات الأساسية أو المهنية) أو ما يعادلها.",
            "متصرف من الدرجة الثانية (السلم 11): الماستر أو الماستر المتخصص أو دبلوم الدراسات العليا المعمقة أو المتخصصة أو ما يعادلها.",
            "مهندس دولة ومهندس معماري من الدرجة الأولى (السلم 11): دبلوم مهندس الدولة أو دبلوم مهندس معماري."
          ]
        },
        {
          "title": "المراحل، من الإعلان إلى النتائج",
          "bullets": [
            "1. نشر الإعلان والقرار، مع آخر أجل لإيداع الترشيحات (غالبا الساعة الرابعة والنصف من آخر يوم).",
            "2. إيداع الملف: عبر الموقع المحدد، أو مباشرة أو بالبريد حسب ما ينص عليه الإعلان.",
            "3. دراسة الملفات، وأحيانا انتقاء أولي (مثلا على أساس نقط الشهادة أو المسار).",
            "4. نشر لائحة المقبولين لاجتياز الاختبار الكتابي، وهي في الغالب بمثابة استدعاء.",
            "5. الاختبار الكتابي، ثم نشر لائحة المقبولين لاجتياز الاختبار الشفوي.",
            "6. الاختبار الشفوي و/أو التطبيقي أمام لجنة المباراة.",
            "7. النتائج النهائية ولائحة الانتظار، ثم تكوين الملف الإداري للتوظيف."
          ]
        },
        {
          "title": "كيف تبدو الاختبارات؟",
          "paragraphs": [
            "الاختبار الكتابي يكون في الغالب موضوعا عاما أو أسئلة متعددة الاختيارات (QCM) لها علاقة بمهام المنصب أو بالتخصص، وبالنسبة للجماعات الترابية باختصاصاتها. أمثلة من قرارات حديثة: ثلاث ساعات بمعامل 4 لتقني في جماعة، وساعة ونصف بمعامل 5 لمحرر قضائي بوزارة العدل.",
            "الاختبار الشفوي (أو التطبيقي) نقاش مع لجنة المباراة في مواضيع مختلفة وفي التخصص، لتقييم قدرتك على القيام بمهام المنصب: يدوم عادة بين 15 و30 دقيقة (وقد يصل إلى 45 دقيقة في بعض الجماعات)، بمعامل 3.",
            "كثير من القرارات تحدد نقطة إقصائية (مثلا أقل من 5 على 20)، ونقطة دنيا في الكتابي للمرور إلى الشفوي (10 أو 12 على 20 حسب الإعلان). اقرأ سلم التنقيط الخاص بمباراتك في القرار."
          ]
        },
        {
          "title": "عادات تحميك من المفاجآت",
          "bullets": [
            "اقرأ القرار كاملا وليس الإعلان المختصر فقط: التفاصيل المهمة (التخصص بالضبط، السن، الوثائق) موجودة فيه.",
            "سجّل التاريخ والساعة الأخيرين، وأودع ملفك قبل الأجل بأيام، فالدقائق الأخيرة غالبا ما تحمل المشاكل.",
            "اختر مركز امتحان واحدا إذا طلب الإعلان ذلك، واحتفظ بما يثبت الإيداع (وصل، لقطة شاشة، إشعار بالتوصل).",
            "تابع اللوائح على بوابة التشغيل العمومي وعلى موقع الإدارة بعد الإيداع.",
            "لا تدفع أي مبلغ للترشح، ولا تشتر ما يسمى «مواضيع مسربة»: الترشح لمباراة عمومية مجاني."
          ]
        }
      ],
      "links": [
        {
          "href": "/concours",
          "text": "المباريات المفتوحة حاليا"
        },
        {
          "href": "/guides/dossier-candidature-concours-maroc",
          "text": "دليل: كيف تُعدّ ملف الترشيح"
        },
        {
          "href": "/guides/reussir-ecrit-oral-concours-maroc",
          "text": "دليل: كيف تنجح في الكتابي والشفوي"
        }
      ]
    },
  },
  {
    slug: 'dossier-candidature-concours-maroc',
    title: 'Constituer son dossier de candidature à un concours public',
    description:
      "Les pièces demandées le plus souvent, le dépôt en ligne et le dépôt papier, l'attestation de réussite, et les erreurs qui font rejeter un dossier : la liste à vérifier avant d'envoyer.",
    updatedAt: '2026-11-17',
    sections: [
      {
        title: 'La règle d’or : la liste de l’arrêté',
        paragraphs: [
          "Chaque arrêté de concours donne sa propre liste de pièces. C'est elle qu'il faut suivre, pièce par pièce. Presque tous les arrêtés précisent qu'un dossier incomplet ou arrivé après la date limite n'est pas pris en compte.",
        ],
      },
      {
        title: 'Les pièces demandées le plus souvent',
        bullets: [
          "Une demande de candidature signée, adressée au responsable indiqué (ministre, directeur, président de la commune…), avec nom, adresse, téléphone et e-mail, et souvent le grade et la spécialité visés.",
          'Un CV à jour, parfois avec photo.',
          "Une copie de la carte nationale d'identité électronique (CNIE), souvent recto-verso.",
          "Une copie du diplôme exigé, parfois certifiée conforme, et la copie du baccalauréat quand l'avis la demande.",
          "Pour un diplôme étranger ou privé : l'arrêté d'équivalence (et sa publication au Bulletin officiel quand l'avis le précise).",
          "Pour les fonctionnaires : l'autorisation de passer le concours délivrée par l'administration d'origine.",
          "Le cas échéant : la carte ou l'attestation de pupille de la Nation, d'ancien militaire, d'ancien combattant ou d'ancien résistant, ou la carte de personne en situation de handicap, pour les postes réservés.",
          "Pour les concours des communes : souvent deux ou trois enveloppes timbrées à l'adresse du candidat.",
          'Pour certains postes : attestations de travail (expérience exigée), permis de conduire (conducteurs, mécaniciens), extrait du casier judiciaire.',
        ],
      },
      {
        title: 'L’attestation de réussite : acceptée ou non ?',
        paragraphs: [
          "Cela dépend de l'arrêté. Certains refusent expressément l'attestation de réussite et exigent le diplôme ; d'autres l'acceptent au dépôt mais demandent l'original du diplôme le jour de l'oral. Si l'avis ne dit rien, le plus prudent est de joindre le diplôme ou de vérifier auprès de l'administration.",
        ],
      },
      {
        title: 'Dépôt en ligne',
        bullets: [
          "Candidater uniquement sur le site indiqué par l'avis (portail de l'emploi public, site de l'administration ou plateforme désignée) : un dossier envoyé par un autre canal est en général refusé.",
          'Scanner chaque pièce lisiblement, en PDF (ou dans le format demandé), en respectant la taille maximale annoncée.',
          'Nommer clairement les fichiers (cnie.pdf, diplome.pdf…) et vérifier chaque fichier avant de valider.',
          "Garder la confirmation d'inscription ou une capture d'écran de la candidature enregistrée.",
        ],
      },
      {
        title: 'Dépôt sur place ou par courrier',
        bullets: [
          "Déposer au bureau d'ordre contre récépissé, ou envoyer en recommandé avec accusé de réception à l'adresse exacte de l'avis.",
          "Attention : en général, c'est la date de réception qui compte, pas la date d'envoi. Anticipez les délais de la poste.",
          "Indiquer sur l'enveloppe le grade et la spécialité visés quand l'avis le demande.",
        ],
      },
      {
        title: 'Les erreurs qui font rejeter un dossier',
        bullets: [
          'Un diplôme ou une spécialité qui ne correspond pas à ceux demandés.',
          "Une pièce manquante (souvent l'autorisation pour les fonctionnaires ou l'équivalence du diplôme).",
          'Une demande non signée ou un fichier illisible.',
          "Un dépôt après l'heure limite ou par un canal non prévu.",
          "Plusieurs candidatures quand l'avis n'en autorise qu'une (un seul centre, une seule spécialité).",
        ],
      },
    ],
    links: [
      { href: '/concours', text: 'Voir les concours ouverts' },
      { href: '/guides/deroulement-concours-fonction-publique-maroc', text: 'Guide : comment se déroule un concours' },
      { href: '/guides/reussir-ecrit-oral-concours-maroc', text: "Guide : réussir l'écrit et l'oral" },
    ],
    ar: {
      "title": "كيف تُعدّ ملف الترشيح لمباراة عمومية؟",
      "description": "الوثائق التي تُطلب في أغلب الأحيان، الإيداع الإلكتروني والإيداع الورقي، مسألة شهادة النجاح، والأخطاء التي تُسقط الملف: لائحة تراجعها قبل الإرسال.",
      "sections": [
        {
          "title": "القاعدة الأولى: لائحة القرار",
          "paragraphs": [
            "لكل قرار مباراة لائحته الخاصة من الوثائق، وهي التي يجب أن تتبعها وثيقة بوثيقة. وتقريبا كل القرارات تنص على أن الملف الناقص أو الذي يصل بعد الأجل لا يؤخذ بعين الاعتبار."
          ]
        },
        {
          "title": "الوثائق التي تتكرر أكثر",
          "bullets": [
            "طلب ترشيح موقّع، موجه إلى المسؤول المذكور في الإعلان (الوزير، المدير، رئيس الجماعة...)، فيه الاسم والعنوان والهاتف والبريد الإلكتروني، وغالبا الدرجة والتخصص المطلوبين.",
            "سيرة ذاتية محينة، أحيانا مع صورة.",
            "نسخة من البطاقة الوطنية للتعريف الإلكترونية، غالبا على الوجهين.",
            "نسخة من الشهادة المطلوبة، مصادق عليها أحيانا، ونسخة من شهادة الباكالوريا إذا طلبها الإعلان.",
            "إذا كانت الشهادة أجنبية أو من مؤسسة خاصة: قرار المعادلة (ومرجع نشره في الجريدة الرسمية إذا نص الإعلان على ذلك).",
            "بالنسبة للموظفين: ترخيص الإدارة الأصلية لاجتياز المباراة.",
            "عند الاقتضاء: بطاقة أو شهادة مكفول الأمة أو قديم العسكريين أو قديم المحاربين أو قديم المقاومين، أو بطاقة الشخص في وضعية إعاقة، للاستفادة من المناصب المحفوظة.",
            "في مباريات الجماعات: غالبا ظرفان أو ثلاثة أظرفة متنبرة تحمل عنوان المترشح.",
            "في بعض المناصب: شهادات العمل (إذا كانت التجربة مطلوبة)، رخصة السياقة (السائقون والميكانيكيون)، أو شهادة السجل العدلي."
          ]
        },
        {
          "title": "شهادة النجاح: هل تُقبل؟",
          "paragraphs": [
            "الأمر يختلف حسب القرار. بعض القرارات ترفض شهادة النجاح صراحة وتشترط الدبلوم، وبعضها يقبلها عند الإيداع ثم يطلب أصل الدبلوم يوم الاختبار الشفوي. وإذا لم يذكر الإعلان شيئا، فالأسلم أن ترفق الدبلوم أو أن تسأل الإدارة."
          ]
        },
        {
          "title": "الإيداع الإلكتروني",
          "bullets": [
            "ترشح فقط عبر الموقع الذي يحدده الإعلان (بوابة التشغيل العمومي، موقع الإدارة أو المنصة المعنية): الملف المرسل بطريقة أخرى يُرفض في الغالب.",
            "امسح كل وثيقة بشكل واضح، بصيغة PDF (أو الصيغة المطلوبة)، واحترم الحجم الأقصى المعلن.",
            "سمّ الملفات بوضوح (cnie.pdf ،diplome.pdf...) وافتح كل ملف للتأكد منه قبل التأكيد.",
            "احتفظ بتأكيد التسجيل أو بلقطة شاشة للترشيح بعد حفظه."
          ]
        },
        {
          "title": "الإيداع المباشر أو عبر البريد",
          "bullets": [
            "أودع الملف بمكتب الضبط مقابل وصل، أو أرسله في رسالة مضمونة مع إشعار بالتوصل إلى العنوان المذكور في الإعلان بالضبط.",
            "انتبه: في الغالب، تاريخ التوصل هو الذي يُحتسب وليس تاريخ الإرسال. احسب حساب مدة البريد.",
            "اكتب على الظرف الدرجة والتخصص المطلوبين إذا نص الإعلان على ذلك."
          ]
        },
        {
          "title": "أخطاء تُسقط الملف",
          "bullets": [
            "شهادة أو تخصص لا يطابق ما يطلبه الإعلان.",
            "وثيقة ناقصة (غالبا ترخيص الموظفين أو معادلة الشهادة).",
            "طلب غير موقّع أو ملف لا يُقرأ.",
            "إيداع بعد الساعة الأخيرة أو بطريقة غير منصوص عليها.",
            "أكثر من ترشيح واحد بينما الإعلان لا يسمح إلا بواحد (مركز واحد، تخصص واحد)."
          ]
        }
      ],
      "links": [
        {
          "href": "/concours",
          "text": "المباريات المفتوحة حاليا"
        },
        {
          "href": "/guides/deroulement-concours-fonction-publique-maroc",
          "text": "دليل: كيف تمر مباراة التوظيف"
        },
        {
          "href": "/guides/reussir-ecrit-oral-concours-maroc",
          "text": "دليل: كيف تنجح في الكتابي والشفوي"
        }
      ]
    },
  },
  {
    slug: 'reussir-ecrit-oral-concours-maroc',
    title: "Réussir l'écrit (QCM, sujet général) et l'oral d'un concours public",
    description:
      "Comment préparer l'épreuve écrite et l'entretien oral d'un concours de la fonction publique marocaine : programme, textes de base, méthode pour les QCM, préparation de l'oral et jour de l'épreuve.",
    updatedAt: '2026-11-17',
    sections: [
      {
        title: 'Partir du programme de votre concours',
        paragraphs: [
          "L'arrêté décrit la nature de chaque épreuve : sujet général, questions à choix multiples, épreuve de spécialité, épreuve pratique. Notez la durée et le coefficient : une épreuve à coefficient élevé mérite plus de temps de préparation. Quand l'arrêté renvoie à un programme (ministère de l'Intérieur pour les collectivités, programme publié par l'administration), procurez-vous-le.",
        ],
      },
      {
        title: 'Les connaissances de base à maîtriser',
        bullets: [
          "Les institutions : la Constitution de 2011 (pouvoirs, droits et libertés, régionalisation avancée).",
          "La fonction publique : le statut général (dahir du 24 février 1958), les droits et obligations du fonctionnaire, les grades et échelles.",
          'L’organisme qui recrute : ses missions, son organisation, ses grands projets (site officiel, rapports d’activité).',
          "Pour les collectivités : la loi organique n° 113-14 relative aux communes et les attributions des collectivités territoriales.",
          'Votre spécialité : les notions de base du diplôme demandé (informatique, génie civil, comptabilité, droit…).',
          "L'actualité économique et sociale du Maroc, souvent présente dans les sujets généraux.",
        ],
      },
      {
        title: 'Méthode pour les QCM',
        bullets: [
          "S'entraîner en conditions réelles : chronomètre, sans aide, puis corriger chaque erreur en lisant l'explication.",
          "Lire toute la question et toutes les propositions avant de répondre : les mauvaises réponses sont souvent proches de la bonne.",
          'Répondre d’abord aux questions sûres, marquer les autres et y revenir.',
          'Revoir régulièrement les erreurs : ce sont elles qui font progresser.',
          "Vérifier dans les consignes du jour si une mauvaise réponse retire des points avant de répondre au hasard.",
        ],
      },
      {
        title: 'Méthode pour le sujet général',
        bullets: [
          'Lire le sujet deux fois et souligner les mots clés.',
          "Faire un plan simple (introduction, deux ou trois parties, conclusion) avant d'écrire.",
          'Illustrer avec des exemples marocains précis et récents.',
          "Garder du temps pour relire l'orthographe et la présentation.",
        ],
      },
      {
        title: "Préparer l'oral",
        paragraphs: [
          "L'oral est un échange avec le jury sur des sujets variés et sur la spécialité, pour juger de votre aptitude à exercer les missions du poste. Il dure le plus souvent entre 15 et 30 minutes.",
        ],
        bullets: [
          'Préparer une présentation de 2 minutes : parcours, diplôme, expériences, motivation pour ce poste précis.',
          "Connaître l'organisme : missions, organisation, actualité.",
          'Réviser les bases de la spécialité et les missions concrètes du poste.',
          'Préparer des réponses aux questions fréquentes : pourquoi ce poste, vos qualités et points à améliorer, une situation difficile gérée.',
          "S'entraîner à voix haute, avec un proche, en respectant le temps.",
        ],
      },
      {
        title: "Le jour de l'épreuve",
        bullets: [
          'Avoir la CNIE et la convocation (ou la liste publiée qui vaut convocation) : sans pièce d’identité, l’accès peut être refusé.',
          'Repérer le centre à l’avance et arriver en avance.',
          'Apporter le matériel autorisé (stylos), et rien de ce qui est interdit par le règlement.',
          'Lire toutes les consignes avant de commencer.',
        ],
      },
    ],
    links: [
      { href: '/preparation', text: 'Les dossiers de préparation et QCM KounKour' },
      { href: '/tests-psychotechniques/en-ligne', text: "S'entraîner aux tests psychotechniques" },
      { href: '/guides/deroulement-concours-fonction-publique-maroc', text: 'Guide : comment se déroule un concours' },
    ],
    ar: {
      "title": "كيف تنجح في الاختبار الكتابي (QCM أو موضوع عام) والاختبار الشفوي؟",
      "description": "طريقة عملية للتحضير للكتابي والشفوي في مباريات الوظيفة العمومية بالمغرب: البرنامج، النصوص الأساسية، أسلوب الإجابة على QCM، التحضير للمقابلة، ويوم الاختبار.",
      "sections": [
        {
          "title": "ابدأ من برنامج مباراتك",
          "paragraphs": [
            "القرار يصف طبيعة كل اختبار: موضوع عام، أسئلة متعددة الاختيارات، اختبار في التخصص، أو اختبار تطبيقي. سجّل المدة والمعامل: الاختبار ذو المعامل الكبير يستحق وقتا أطول. وإذا كان القرار يحيل على برنامج معين (برنامج وزارة الداخلية بالنسبة للجماعات، أو برنامج تنشره الإدارة)، فاحصل عليه."
          ]
        },
        {
          "title": "المعارف الأساسية التي يجب أن تتقنها",
          "bullets": [
            "المؤسسات: دستور 2011 (السلط، الحقوق والحريات، الجهوية المتقدمة).",
            "الوظيفة العمومية: النظام الأساسي العام (ظهير 24 فبراير 1958)، حقوق الموظف وواجباته، الدرجات والسلالم.",
            "الإدارة التي تنظم المباراة: مهامها، تنظيمها، ومشاريعها الكبرى (الموقع الرسمي، تقارير النشاط).",
            "بالنسبة للجماعات الترابية: القانون التنظيمي رقم 113.14 المتعلق بالجماعات واختصاصات الجماعات الترابية.",
            "تخصصك: أساسيات الشهادة المطلوبة (معلوميات، هندسة مدنية، محاسبة، قانون...).",
            "المستجدات الاقتصادية والاجتماعية للمغرب، فهي تحضر كثيرا في المواضيع العامة."
          ]
        },
        {
          "title": "كيف تتعامل مع أسئلة QCM",
          "bullets": [
            "تدرّب في ظروف حقيقية: بتوقيت ودون مساعدة، ثم صحّح كل خطأ بقراءة الشرح.",
            "اقرأ السؤال كاملا وكل الاقتراحات قبل أن تجيب: الأجوبة الخاطئة تكون غالبا قريبة من الصحيحة.",
            "أجب أولا عن الأسئلة التي تعرفها جيدا، وضع علامة على الباقي ثم عد إليه.",
            "راجع أخطاءك بانتظام: منها تتعلم أكثر.",
            "تأكد من تعليمات يوم الاختبار: هل يُخصم شيء عن الجواب الخاطئ؟ قبل أن تجيب عشوائيا."
          ]
        },
        {
          "title": "كيف تكتب الموضوع العام",
          "bullets": [
            "اقرأ الموضوع مرتين وضع خطا تحت الكلمات المفتاحية.",
            "ضع تصميما بسيطا (مقدمة، جزآن أو ثلاثة، خاتمة) قبل أن تبدأ الكتابة.",
            "استشهد بأمثلة مغربية دقيقة وحديثة.",
            "اترك وقتا لمراجعة الإملاء وتنظيم الورقة."
          ]
        },
        {
          "title": "التحضير للاختبار الشفوي",
          "paragraphs": [
            "الشفوي حوار مع لجنة المباراة في مواضيع مختلفة وفي التخصص، الهدف منه معرفة مدى قدرتك على القيام بمهام المنصب. يدوم في الغالب بين 15 و30 دقيقة."
          ],
          "bullets": [
            "حضّر تقديما لنفسك في دقيقتين: مسارك، شهادتك، تجاربك، ولماذا هذا المنصب بالذات.",
            "تعرّف على الإدارة: مهامها، تنظيمها، وآخر مستجداتها.",
            "راجع أساسيات تخصصك والمهام الفعلية للمنصب.",
            "حضّر أجوبتك عن الأسئلة المتكررة: لماذا هذا المنصب، نقاط قوتك وما تحتاج إلى تحسينه، موقف صعب تعاملت معه.",
            "تدرّب بصوت مرتفع، مع شخص قريب منك، واحترم الوقت."
          ]
        },
        {
          "title": "يوم الاختبار",
          "bullets": [
            "احمل البطاقة الوطنية والاستدعاء (أو اللائحة المنشورة التي تقوم مقامه): بدون وثيقة هوية قد يُرفض دخولك.",
            "تعرّف على مكان المركز مسبقا واحضر قبل الوقت.",
            "أحضر الأدوات المسموح بها (أقلام)، ولا شيء مما يمنعه النظام.",
            "اقرأ كل التعليمات قبل أن تبدأ."
          ]
        }
      ],
      "links": [
        {
          "href": "/preparation",
          "text": "ملفات التحضير وأسئلة كونكور"
        },
        {
          "href": "/tests-psychotechniques/en-ligne",
          "text": "تدرّب على الاختبارات النفسية التقنية"
        },
        {
          "href": "/guides/deroulement-concours-fonction-publique-maroc",
          "text": "دليل: كيف تمر مباراة التوظيف"
        }
      ]
    },
  },
  {
    "slug": "lire-arrete-concours-maroc",
    "title": "Lire un arrêté de concours : la méthode rubrique par rubrique",
    "description": "Préambule, postes, spécialités, conditions, épreuves, coefficients, notes éliminatoires, pièces et dates : comment lire l'arrêté officiel d'un concours sans rien rater, avec les pièges les plus fréquents.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Avis, arrêté, décision : quel texte fait foi ?",
        "paragraphs": [
          "Sur le portail de l'emploi public, chaque concours apparaît d'abord sous la forme d'un avis court : intitulé, nombre de postes, date limite, mode de dépôt. Cet avis est un résumé. Le texte qui fait foi est l'arrêté (ou la décision) signé par l'autorité qui organise le concours, presque toujours joint en PDF. C'est lui qui fixe les conditions, les épreuves et les pièces du dossier.",
          "Prenez donc l'habitude de télécharger l'arrêté et de le garder jusqu'à la fin du concours. Si l'avis et l'arrêté ne disent pas la même chose, c'est l'arrêté qui compte. Les fiches KounKour sont établies à partir de ce texte et renvoient toujours vers lui."
        ]
      },
      {
        "title": "Le préambule : les « vu » ne sont pas du remplissage",
        "paragraphs": [
          "Un arrêté commence par une liste de textes précédés de « Vu » : le statut général de la fonction publique, le décret n° 2-11-621 du 25 novembre 2011 sur l'organisation des concours, puis le statut particulier du corps concerné (par exemple celui des administrateurs, des techniciens ou des ingénieurs). Pour les collectivités territoriales, l'arrêté du ministre de l'Intérieur qui fixe les conditions et programmes de leurs concours est aussi cité.",
          "Vous n'avez pas besoin de lire tous ces textes, mais repérez le statut particulier cité : il vous dit dans quel corps vous serez recruté, ce qui détermine votre grade, votre échelle et vos possibilités d'avancement. C'est aussi une bonne source de révision pour l'oral, car le jury attend que vous connaissiez le cadre de votre futur métier."
        ]
      },
      {
        "title": "Les postes et les spécialités",
        "paragraphs": [
          "Le premier article donne le nombre de postes, souvent réparti par spécialité, parfois par ville ou par région d'affectation. Lisez ce tableau avec attention : un concours de « 20 postes » peut n'offrir qu'un seul poste dans votre spécialité.",
          "La plupart des arrêtés réservent une partie des postes à certaines catégories (pupilles de la Nation, anciens militaires et anciens combattants, personnes en situation de handicap). Si vous relevez de l'une d'elles, le justificatif fait partie du dossier. Certains arrêtés précisent aussi qu'on ne peut postuler qu'à une seule spécialité ou à un seul centre d'examen : ne vous dispersez pas, une double candidature peut être écartée."
        ]
      },
      {
        "title": "Les conditions d'accès : diplôme, âge, situation",
        "paragraphs": [
          "Le diplôme est la condition qui élimine le plus de dossiers. L'arrêté indique le diplôme exigé et, souvent, la spécialité exacte. Comparez l'intitulé de votre diplôme mot à mot : une filière voisine n'est pas automatiquement acceptée. Si l'arrêté parle de « diplôme équivalent », l'équivalence doit être reconnue officiellement.",
          "Pour l'âge, repérez deux éléments : la limite (souvent 40 ans, parfois 45 ans pour certains grades) et la date à laquelle elle est calculée. Les fonctionnaires qui se présentent doivent en général fournir l'autorisation de leur administration : demandez-la tôt, les délais internes sont parfois longs."
        ]
      },
      {
        "title": "Les épreuves : nature, durée et coefficient",
        "paragraphs": [
          "L'article sur les épreuves est le plus important pour votre préparation. Pour chaque épreuve, notez sa nature (sujet général, questions de spécialité, QCM, épreuve pratique, entretien), sa durée et son coefficient. Le coefficient vous dit où mettre votre énergie : avec un écrit au coefficient 4 et un oral au coefficient 3, l'écrit pèse 4 sur 7, soit environ 57 % de la note finale.",
          "Cherchez ensuite les notes éliminatoires (par exemple toute note inférieure à 5 sur 20) et le seuil d'admissibilité pour passer de l'écrit à l'oral. Un candidat très fort dans une matière peut être éliminé par une seule copie faible. Certains arrêtés prévoient une présélection sur dossier ou limitent le nombre de candidats convoqués à l'écrit : lisez comment elle se fait, car elle peut dépendre des notes ou des mentions du diplôme."
        ]
      },
      {
        "title": "Le dossier, le dépôt et le calendrier",
        "paragraphs": [
          "La liste des pièces de l'arrêté est la seule qui compte : ne vous fiez pas à la liste d'un autre concours, même de la même administration. Repérez le mode de dépôt (en ligne, sur place, par courrier), la date et l'heure limites, et pour le courrier, si c'est la date d'envoi ou de réception qui est prise en compte.",
          "Notez aussi où seront publiées les listes : dans la plupart des arrêtés, la publication sur le portail de l'emploi public et sur le site de l'administration vaut convocation. Vous ne recevrez peut-être aucun courrier : c'est à vous de surveiller les listes."
        ]
      },
      {
        "title": "Votre fiche de lecture en 10 questions",
        "bullets": [
          "Quel est le texte de référence (arrêté ou décision) et l'ai-je téléchargé ?",
          "Combien de postes dans MA spécialité, et où seront-ils affectés ?",
          "Mon diplôme correspond-il exactement à celui demandé ?",
          "Suis-je dans la limite d'âge, calculée à la date indiquée ?",
          "Ai-je besoin d'une autorisation (fonctionnaire) ou d'un justificatif (poste réservé) ?",
          "Quelles épreuves, quelles durées, quels coefficients ?",
          "Y a-t-il une note éliminatoire ou une présélection ?",
          "Quelles pièces exactement, et dans quel format ?",
          "Comment et avant quelle date et quelle heure déposer ?",
          "Où et comment les listes seront-elles publiées ?"
        ]
      }
    ],
    "links": [
      {
        "href": "/concours",
        "text": "Les concours ouverts en ce moment"
      },
      {
        "href": "/guides/dossier-candidature-concours-maroc",
        "text": "Guide : constituer son dossier de candidature"
      },
      {
        "href": "/guides/deroulement-concours-fonction-publique-maroc",
        "text": "Guide : comment se déroule un concours"
      }
    ],
    "ar": {
      "title": "كيف تقرأ قرار المباراة: الطريقة بندا ببند",
      "description": "الديباجة، عدد المناصب، التخصصات، الشروط، الاختبارات، المعاملات، النقط الإقصائية، الوثائق والآجال: كيف تقرأ القرار الرسمي للمباراة دون أن يفوتك شيء.",
      "sections": [
        {
          "title": "الإعلان أم القرار: أي نص هو المرجع؟",
          "paragraphs": [
            "يظهر كل إعلان على بوابة التشغيل العمومي في شكل ملخص قصير: التسمية، عدد المناصب، آخر أجل، وطريقة الإيداع. أما النص المرجعي فهو القرار أو المقرر الموقع من الجهة المنظمة، والمرفق غالبا بصيغة PDF. هو الذي يحدد الشروط والاختبارات ووثائق الملف.",
            "حمّل القرار واحتفظ به إلى نهاية المباراة. وإذا اختلف الإعلان عن القرار، فالعبرة بالقرار. بطاقات كونكور تنجز انطلاقا من هذا النص وتحيل عليه دائما."
          ]
        },
        {
          "title": "الديباجة: نصوص «بناء على» ليست حشوا",
          "paragraphs": [
            "يبدأ القرار بلائحة نصوص: النظام الأساسي العام للوظيفة العمومية، والمرسوم رقم 2.11.621 الصادر في 25 نونبر 2011 المتعلق بتنظيم المباريات، ثم النظام الأساسي الخاص بالهيئة المعنية. حدد هذا النظام الخاص: فهو يبين الهيئة التي ستوظف فيها، ودرجتك وسلمك وإمكانيات الترقي، كما يفيدك في التحضير للشفوي."
          ]
        },
        {
          "title": "المناصب والتخصصات والشروط",
          "paragraphs": [
            "المادة الأولى تحدد عدد المناصب حسب التخصص وأحيانا حسب المدينة. مباراة «20 منصبا» قد لا تتضمن إلا منصبا واحدا في تخصصك. أغلب القرارات تخصص نسبة من المناصب لفئات معينة، وبعضها يمنع الترشح لأكثر من تخصص أو مركز امتحان.",
            "الشهادة هي الشرط الذي يقصي أكبر عدد من الملفات: قارن تسمية شهادتك حرفيا مع المطلوب. وبالنسبة للسن، انتبه إلى الحد الأقصى وإلى التاريخ الذي يحسب فيه. والموظفون يحتاجون غالبا إلى ترخيص إدارتهم، فاطلبه مبكرا."
          ]
        },
        {
          "title": "الاختبارات: النوع والمدة والمعامل",
          "paragraphs": [
            "سجّل لكل اختبار نوعه ومدته ومعامله. المعامل يدلك على أين تضع مجهودك: إذا كان معامل الكتابي 4 ومعامل الشفوي 3، فالكتابي يمثل 4 من 7، أي حوالي 57٪ من النقطة النهائية. ابحث كذلك عن النقطة الإقصائية وعتبة المرور إلى الشفوي، وعن الانتقاء الأولي إن وجد."
          ]
        },
        {
          "title": "بطاقة القراءة في 10 أسئلة",
          "bullets": [
            "ما هو النص المرجعي وهل حملته؟",
            "كم منصبا في تخصصي وأين التعيين؟",
            "هل شهادتي مطابقة تماما للمطلوب؟",
            "هل أنا داخل حد السن في التاريخ المحدد؟",
            "هل أحتاج إلى ترخيص أو وثيقة إثبات؟",
            "ما هي الاختبارات ومددها ومعاملاتها؟",
            "هل توجد نقطة إقصائية أو انتقاء أولي؟",
            "ما هي الوثائق المطلوبة بالضبط؟",
            "كيف ومتى (التاريخ والساعة) أودع الملف؟",
            "أين وكيف ستنشر اللوائح؟"
          ]
        }
      ],
      "links": [
        {
          "href": "/concours",
          "text": "المباريات المفتوحة حاليا"
        },
        {
          "href": "/guides/dossier-candidature-concours-maroc",
          "text": "دليل: كيف تُعدّ ملف الترشيح"
        },
        {
          "href": "/guides/deroulement-concours-fonction-publique-maroc",
          "text": "دليل: كيف تمر مباراة التوظيف"
        }
      ]
    }
  },
  {
    "slug": "planning-revision-concours-4-semaines",
    "title": "Préparer un concours en 4 semaines : le planning de révision semaine par semaine",
    "description": "Un plan concret pour les quatre semaines qui précèdent l'écrit : diagnostic, bases, spécialité, épreuves blanches et dernière ligne droite, avec une routine quotidienne adaptée à ceux qui travaillent.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Avant de commencer : le diagnostic (jour 1)",
        "paragraphs": [
          "Une bonne préparation part du programme de VOTRE concours, pas d'un programme général. Relisez l'article de l'arrêté consacré aux épreuves et écrivez sur une page : chaque épreuve, sa durée, son coefficient, et ce qu'elle porte (culture générale, spécialité, QCM, rédaction, pratique, oral).",
          "Faites ensuite un test sans préparation : un QCM corrigé du même métier ou un ancien sujet, en temps limité. Notez votre score par thème. Ce diagnostic vous dit où vous perdez le plus de points : c'est là que vos quatre semaines doivent aller en priorité, en tenant compte des coefficients."
        ]
      },
      {
        "title": "Les trois principes qui font progresser",
        "bullets": [
          "Se tester plutôt que relire : refaire des questions de mémoire fixe beaucoup mieux qu'une relecture passive.",
          "Espacer les révisions : revoir un chapitre le lendemain, puis trois jours après, puis la semaine suivante.",
          "S'entraîner dans les conditions de l'épreuve : même durée, sans téléphone, sans notes. La gestion du temps se travaille.",
          "Corriger chaque erreur : une fiche « mes erreurs » relue chaque semaine vaut plus qu'un nouveau chapitre."
        ]
      },
      {
        "title": "Semaine 1 : les bases",
        "paragraphs": [
          "Consacrez la première semaine aux fondamentaux qui reviennent dans presque tous les concours : les institutions (Constitution de 2011, Parlement, gouvernement, collectivités territoriales), les grands textes de l'administration, et les notions de base de votre spécialité. Faites une fiche d'une page par thème.",
          "Chaque jour, terminez par 20 à 30 questions de QCM sur les thèmes du jour. Le dimanche, refaites les questions ratées de la semaine."
        ]
      },
      {
        "title": "Semaine 2 : la spécialité en profondeur",
        "paragraphs": [
          "La deuxième semaine va à la spécialité, car c'est souvent elle qui porte le plus gros coefficient. Reprenez les cours de votre diplôme sur les points listés par le programme du concours, et cherchez des sujets de concours précédents du même métier : ils montrent le niveau attendu et les thèmes qui reviennent.",
          "Continuez le QCM quotidien, mais mélangez désormais bases et spécialité. Pour un écrit rédigé, entraînez-vous à faire un plan détaillé en 20 minutes sur un sujet par jour."
        ]
      },
      {
        "title": "Semaine 3 : les épreuves blanches",
        "paragraphs": [
          "Programmez au moins deux épreuves blanches complètes, à l'heure réelle du concours si vous la connaissez. Corrigez-vous ensuite honnêtement : la correction compte autant que l'épreuve. Mesurez le temps passé par partie et repérez où vous perdez des minutes.",
          "Entre les épreuves blanches, retravaillez uniquement les thèmes faibles révélés par vos erreurs. Si votre concours comporte des tests psychotechniques, ajoutez 20 minutes d'exercices chronométrés par jour."
        ]
      },
      {
        "title": "Semaine 4 : consolider et préparer le jour J",
        "paragraphs": [
          "La dernière semaine ne sert pas à apprendre de nouveaux chapitres. Relisez vos fiches, votre fiche d'erreurs et refaites des QCM courts. Préparez aussi l'oral si l'arrêté en prévoit un : présentation de deux minutes, motivation pour le poste, connaissance de l'administration qui recrute.",
          "Réglez la logistique : convocation ou liste des admis, pièce d'identité, trajet, heure d'arrivée. Les deux derniers jours, dormez normalement : une nuit blanche fait perdre plus de points qu'elle n'en rapporte."
        ]
      },
      {
        "title": "Une journée type quand on travaille (2 h 30)",
        "bullets": [
          "45 min : une fiche de cours (nouveau thème ou révision espacée).",
          "45 min : 30 questions de QCM chronométrées.",
          "30 min : correction détaillée et mise à jour de la fiche d'erreurs.",
          "30 min : actualité de l'administration et des grands chantiers du pays, à partir de sources officielles.",
          "Le week-end : une épreuve blanche (semaines 3 et 4) ou un bloc de 3 heures sur la spécialité."
        ]
      },
      {
        "title": "S'il vous reste moins de 4 semaines",
        "paragraphs": [
          "Gardez le même ordre, mais comprimez : quelques jours de bases, puis la spécialité selon les coefficients, et au moins une épreuve blanche. Avec une seule semaine, concentrez-vous sur le QCM quotidien, la fiche d'erreurs et l'épreuve au plus gros coefficient."
        ]
      }
    ],
    "links": [
      {
        "href": "/preparation",
        "text": "Dossiers de préparation et QCM corrigés"
      },
      {
        "href": "/guides/reussir-ecrit-oral-concours-maroc",
        "text": "Guide : réussir l'écrit et l'oral"
      },
      {
        "href": "/tests-psychotechniques/en-ligne",
        "text": "S'entraîner aux tests psychotechniques"
      }
    ],
    "ar": {
      "title": "التحضير للمباراة في 4 أسابيع: برنامج المراجعة أسبوعا بأسبوع",
      "description": "خطة عملية للأسابيع الأربعة التي تسبق الكتابي: التشخيص، الأساسيات، التخصص، الاختبارات التجريبية والمرحلة الأخيرة، مع برنامج يومي يناسب من يعمل.",
      "sections": [
        {
          "title": "قبل البدء: التشخيص (اليوم الأول)",
          "paragraphs": [
            "انطلق من برنامج مباراتك أنت كما يحدده القرار: اكتب كل اختبار ومدته ومعامله ومضمونه. ثم أجب على أسئلة مصححة من نفس المهنة في وقت محدد دون تحضير، وسجّل نتيجتك حسب المحاور. هذا التشخيص يبين لك أين تضيع أكبر عدد من النقط، فتوجه إليه وقتك مع مراعاة المعاملات."
          ]
        },
        {
          "title": "ثلاثة مبادئ للتقدم",
          "bullets": [
            "اختبر نفسك بدل إعادة القراءة فقط.",
            "باعد بين المراجعات: غدا، ثم بعد ثلاثة أيام، ثم بعد أسبوع.",
            "تدرّب في ظروف الاختبار: نفس المدة، دون هاتف ولا مذكرات.",
            "صحح كل خطأ ودوّنه في «بطاقة أخطائي» وراجعها كل أسبوع."
          ]
        },
        {
          "title": "الأسابيع الأربعة",
          "bullets": [
            "الأسبوع 1: الأساسيات (المؤسسات، دستور 2011، الجماعات الترابية، مبادئ التخصص) مع 20 إلى 30 سؤالا يوميا.",
            "الأسبوع 2: التخصص بعمق، ومواضيع مباريات سابقة لنفس المهنة، وتصميم مفصل لموضوع كل يوم.",
            "الأسبوع 3: اختباران تجريبيان كاملان على الأقل، وتصحيح صارم، ثم العمل على نقط الضعف.",
            "الأسبوع 4: مراجعة البطاقات وبطاقة الأخطاء، والتحضير للشفوي، وتنظيم يوم الامتحان، والنوم الكافي."
          ]
        },
        {
          "title": "يوم نموذجي لمن يعمل (ساعتان ونصف)",
          "bullets": [
            "45 دقيقة: بطاقة درس.",
            "45 دقيقة: 30 سؤالا في وقت محدد.",
            "30 دقيقة: تصحيح مفصل وتحديث بطاقة الأخطاء.",
            "30 دقيقة: مستجدات الإدارة والأوراش الكبرى من مصادر رسمية.",
            "نهاية الأسبوع: اختبار تجريبي أو 3 ساعات في التخصص."
          ]
        }
      ],
      "links": [
        {
          "href": "/preparation",
          "text": "ملفات التحضير وأسئلة كونكور المصححة"
        },
        {
          "href": "/guides/reussir-ecrit-oral-concours-maroc",
          "text": "دليل: كيف تنجح في الكتابي والشفوي"
        },
        {
          "href": "/tests-psychotechniques/en-ligne",
          "text": "تدرّب على الاختبارات النفسية التقنية"
        }
      ]
    }
  },
  {
    "slug": "tests-psychotechniques-concours-methode",
    "title": "Tests psychotechniques aux concours : les 6 familles d'exercices et la méthode",
    "description": "Matrices, dominos, cubes, logique mécanique, attention et suites logiques : ce que mesure chaque famille de tests psychotechniques, la méthode pour la résoudre et un plan d'entraînement chronométré.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Ce que mesurent ces tests",
        "paragraphs": [
          "Les tests psychotechniques ne vérifient pas des connaissances : ils mesurent des aptitudes, comme le raisonnement logique, la représentation dans l'espace, la concentration ou la rapidité. Certains concours en prévoient, notamment pour des métiers où la vigilance et le sang-froid comptent ; l'arrêté du concours ou la convocation le précise.",
          "La bonne nouvelle : ces aptitudes progressent nettement avec l'entraînement, surtout parce qu'on apprend à reconnaître les types d'exercices et à gérer le temps. Un candidat qui découvre le format le jour J perd des minutes précieuses à comprendre la consigne."
        ]
      },
      {
        "title": "1. Les matrices (type Raven)",
        "paragraphs": [
          "Une grille de figures dont la dernière case manque : il faut trouver la figure qui complète la logique. Méthode : lisez la grille ligne par ligne, puis colonne par colonne, et cherchez ce qui change (nombre d'éléments, rotation, couleur, position, ajout ou suppression). Formulez la règle avant de regarder les réponses, puis éliminez les propositions qui ne la respectent pas."
        ]
      },
      {
        "title": "2. Les dominos",
        "paragraphs": [
          "Une suite de dominos dont il faut trouver le dernier. Les deux moitiés évoluent souvent indépendamment : l'une peut augmenter de 1, l'autre diminuer de 2, en recommençant après 6 (les valeurs vont de 0 à 6). Méthode : écrivez séparément la suite du haut et la suite du bas, cherchez la progression de chacune, et pensez aux suites alternées (une case sur deux)."
        ]
      },
      {
        "title": "3. Les cubes et les patrons",
        "paragraphs": [
          "Il faut reconnaître le cube obtenu en pliant un patron, ou compter des cubes dans un assemblage. Méthode : repérez deux faces opposées sur le patron (elles ne peuvent jamais être visibles ensemble), puis vérifiez l'orientation d'un motif par rapport à ses voisins. Pour les assemblages, comptez étage par étage sans oublier les cubes cachés qui soutiennent les autres."
        ]
      },
      {
        "title": "4. La logique mécanique",
        "paragraphs": [
          "Engrenages, poulies, leviers, vases communicants : on demande dans quel sens tourne une roue ou quelle force est nécessaire. Retenez quelques règles simples : deux engrenages en contact tournent en sens inverse, une courroie croisée inverse aussi le sens, et un levier demande moins de force quand on appuie loin du point d'appui. Dessinez des flèches sur le brouillon pour suivre le mouvement."
        ]
      },
      {
        "title": "5. L'attention et le barrage",
        "paragraphs": [
          "Il faut barrer dans une grille tous les signes identiques à un modèle, le plus vite possible et sans erreur. La vitesse compte, mais les oublis et les erreurs coûtent souvent des points. Méthode : avancez ligne par ligne, toujours dans le même sens, sans revenir en arrière, et gardez un rythme régulier plutôt que des accélérations."
        ]
      },
      {
        "title": "6. Les suites logiques",
        "paragraphs": [
          "Une suite de nombres ou de lettres dont il faut trouver le terme suivant. Calculez d'abord les écarts entre termes successifs, puis les écarts entre ces écarts. Si rien n'apparaît, testez une multiplication, une suite alternée (deux suites imbriquées) ou une opération sur les deux termes précédents. Pour les lettres, remplacez-les par leur rang dans l'alphabet."
        ]
      },
      {
        "title": "Gérer le temps le jour du test",
        "bullets": [
          "Lisez la consigne et l'exemple jusqu'au bout : c'est là que la règle du jeu est expliquée.",
          "Ne restez pas bloqué : une question difficile vaut souvent autant qu'une facile. Passez et revenez si le temps le permet.",
          "Demandez ou lisez si les mauvaises réponses sont pénalisées : cela change l'intérêt de répondre au hasard.",
          "Gardez un rythme constant ; la fatigue arrive vite sur les séries longues."
        ]
      },
      {
        "title": "Un plan d'entraînement en deux semaines",
        "bullets": [
          "Jours 1 à 3 : une famille par jour, sans chrono, pour comprendre les règles et les pièges.",
          "Jours 4 à 10 : 20 minutes par jour en mélangeant les familles, avec chronomètre.",
          "Jours 11 à 14 : séries complètes en conditions réelles, puis analyse des erreurs."
        ]
      }
    ],
    "links": [
      {
        "href": "/tests-psychotechniques/en-ligne",
        "text": "Tests psychotechniques en ligne, corrigés"
      },
      {
        "href": "/tests-psychotechniques/en-ligne/matrices-de-raven",
        "text": "S'entraîner : matrices de Raven"
      },
      {
        "href": "/tests-psychotechniques/en-ligne/dominos",
        "text": "S'entraîner : test des dominos"
      },
      {
        "href": "/tests-psychotechniques/en-ligne/cubes-aptitude-spatiale",
        "text": "S'entraîner : cubes et patrons"
      },
      {
        "href": "/tests-psychotechniques/en-ligne/logique-mecanique",
        "text": "S'entraîner : logique mécanique"
      },
      {
        "href": "/tests-psychotechniques/en-ligne/test-de-barrage",
        "text": "S'entraîner : attention et barrage"
      },
      {
        "href": "/tests-psychotechniques/en-ligne/suites-numeriques",
        "text": "S'entraîner : suites logiques"
      }
    ],
    "ar": {
      "title": "الاختبارات النفسية التقنية في المباريات: 6 أنواع من التمارين والطريقة",
      "description": "المصفوفات، الدومينو، المكعبات، المنطق الميكانيكي، الانتباه والمتتاليات: ماذا يقيس كل نوع، وكيف تحله، وبرنامج تدريب بالتوقيت.",
      "sections": [
        {
          "title": "ماذا تقيس هذه الاختبارات؟",
          "paragraphs": [
            "لا تقيس الاختبارات النفسية التقنية المعارف بل القدرات: الاستدلال المنطقي، التصور في الفضاء، التركيز والسرعة. بعض المباريات تنص عليها، ويحدد ذلك القرار أو الاستدعاء. وهذه القدرات تتحسن بوضوح مع التدريب، لأنك تتعلم التعرف على أنواع التمارين وتدبير الوقت."
          ]
        },
        {
          "title": "الأنواع الستة وطريقة كل نوع",
          "bullets": [
            "المصفوفات: اقرأ الشبكة سطرا سطرا ثم عمودا عمودا، وابحث عما يتغير (العدد، الدوران، الموقع)، وصغ القاعدة قبل النظر في الأجوبة.",
            "الدومينو: اكتب متتالية الجزء العلوي ومتتالية الجزء السفلي كلا على حدة، وتذكر أن القيم من 0 إلى 6 ثم تعود.",
            "المكعبات والتصاميم: حدد الوجهين المتقابلين (لا يظهران معا أبدا)، ثم تحقق من اتجاه الرسم بالنسبة لجيرانه.",
            "المنطق الميكانيكي: عجلتان مسننتان متلامستان تدوران في اتجاهين متعاكسين، والرافعة تحتاج قوة أقل كلما ضغطت بعيدا عن نقطة الارتكاز.",
            "الانتباه والشطب: تقدم سطرا سطرا في نفس الاتجاه وبإيقاع منتظم، فالأخطاء والسهو يكلفان نقطا.",
            "المتتاليات: احسب الفروق ثم فروق الفروق، وجرب الضرب والمتتاليات المتناوبة، وحوّل الحروف إلى رتبها في الأبجدية."
          ]
        },
        {
          "title": "تدبير الوقت وبرنامج أسبوعين",
          "bullets": [
            "اقرأ التعليمة والمثال إلى النهاية.",
            "لا تبق عالقا: انتقل إلى السؤال الموالي وارجع إن سمح الوقت.",
            "تأكد هل الجواب الخاطئ يخصم نقطا قبل أن تجيب عشوائيا.",
            "الأيام 1 إلى 3: نوع واحد كل يوم دون توقيت. الأيام 4 إلى 10: 20 دقيقة يوميا بالتوقيت. الأيام 11 إلى 14: سلاسل كاملة في ظروف حقيقية."
          ]
        }
      ],
      "links": [
        {
          "href": "/tests-psychotechniques/en-ligne",
          "text": "اختبارات نفسية تقنية مصححة"
        },
        {
          "href": "/tests-psychotechniques",
          "text": "الاختبارات النفسية التقنية حسب المؤسسة"
        },
        {
          "href": "/guides/planning-revision-concours-4-semaines",
          "text": "دليل: التحضير في 4 أسابيع"
        }
      ]
    }
  },
  {
    "slug": "apres-concours-resultats-liste-attente",
    "title": "Après le concours : listes, résultats, liste d'attente et prise de fonction",
    "description": "Les listes publiées après le dépôt, la différence entre liste principale et liste d'attente, le dossier administratif à préparer, la nomination comme stagiaire et les réflexes pour ne rater aucune étape.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Les listes, une étape après l'autre",
        "paragraphs": [
          "Après la date limite, l'administration publie plusieurs listes successives. Leur nombre dépend du concours, mais l'ordre habituel est le suivant : la liste des candidats admis à passer l'écrit (parfois après une présélection), la liste des admissibles à l'oral ou à l'épreuve pratique, puis les résultats définitifs avec, le plus souvent, une liste d'attente.",
          "Ces listes sont publiées sur le portail de l'emploi public et sur le site de l'administration. Dans la plupart des arrêtés, cette publication vaut convocation : vous ne recevrez pas forcément de courrier ni de SMS. Après avoir déposé votre dossier, prenez l'habitude de vérifier les publications plusieurs fois par semaine."
        ]
      },
      {
        "title": "Votre nom n'apparaît pas : que faire ?",
        "paragraphs": [
          "Vérifiez d'abord que vous consultez la bonne liste : même concours, même spécialité, même centre d'examen. Les listes sont souvent classées par numéro de candidature ou par CIN, pas par ordre alphabétique : cherchez avec votre numéro.",
          "Si vous pensez qu'il s'agit d'une erreur (dossier complet et conforme), contactez rapidement l'administration organisatrice, par écrit, en joignant la preuve de dépôt. Gardez une copie de votre échange. Les délais sont courts entre deux étapes : n'attendez pas."
        ]
      },
      {
        "title": "Liste principale et liste d'attente",
        "paragraphs": [
          "La liste principale contient autant de candidats que de postes ouverts, classés selon leur note finale. La liste d'attente classe les candidats suivants : ils peuvent être appelés si un admis renonce, ne fournit pas son dossier ou ne rejoint pas son poste.",
          "Être sur liste d'attente n'est donc pas un échec : selon le nombre de désistements, plusieurs candidats sont parfois appelés. Les conditions d'appel et la durée de validité de la liste dépendent de la réglementation et du texte du concours : lisez-les, et laissez des coordonnées à jour."
        ]
      },
      {
        "title": "Le dossier administratif après l'admission",
        "paragraphs": [
          "Une fois admis, vous devez constituer un dossier de recrutement, dans un délai fixé par l'administration. Les pièces varient, mais on retrouve souvent : copies certifiées des diplômes, copie de la carte nationale, extrait d'acte de naissance, fiche anthropométrique ou extrait de casier judiciaire, certificats médicaux d'aptitude, photos, et le relevé d'identité bancaire pour le salaire.",
          "Certaines de ces pièces prennent du temps à obtenir. Dès la publication de l'admissibilité à l'oral, vous pouvez commencer à les rassembler pour ne pas être pris de court."
        ]
      },
      {
        "title": "Nomination, stage et titularisation",
        "paragraphs": [
          "Le candidat recruté est en principe nommé d'abord en qualité de stagiaire. La durée et les modalités du stage sont fixées par le statut général et le statut particulier du corps ; à l'issue du stage, si la manière de servir est jugée satisfaisante, le fonctionnaire est titularisé dans son grade.",
          "L'affectation est indiquée par l'administration selon ses besoins et, parfois, selon le classement des candidats. Si vous êtes admis à plusieurs concours, vous devrez choisir : informez par écrit les administrations auxquelles vous renoncez, cela permet d'appeler les candidats suivants."
        ]
      },
      {
        "title": "Les réflexes à garder",
        "bullets": [
          "Conserver l'arrêté, la preuve de dépôt et toutes les convocations jusqu'à la nomination.",
          "Surveiller les listes régulièrement : la publication vaut souvent convocation.",
          "Chercher son nom par numéro de candidature ou CIN, dans la bonne spécialité.",
          "Préparer les pièces du dossier de recrutement à l'avance.",
          "Garder téléphone et adresse e-mail à jour auprès de l'administration.",
          "Renoncer par écrit si l'on choisit un autre concours."
        ]
      }
    ],
    "links": [
      {
        "href": "/concours",
        "text": "Suivre les concours et leurs listes sur KounKour"
      },
      {
        "href": "/guides/deroulement-concours-fonction-publique-maroc",
        "text": "Guide : comment se déroule un concours"
      },
      {
        "href": "/guides/reussir-ecrit-oral-concours-maroc",
        "text": "Guide : réussir l'écrit et l'oral"
      }
    ],
    "ar": {
      "title": "بعد المباراة: اللوائح، النتائج، لائحة الانتظار وتسلم العمل",
      "description": "اللوائح المنشورة بعد الإيداع، الفرق بين اللائحة الرئيسية ولائحة الانتظار، الملف الإداري، التعيين بصفة متدرب، والعادات التي تجنبك تفويت أي مرحلة.",
      "sections": [
        {
          "title": "اللوائح مرحلة بعد مرحلة",
          "paragraphs": [
            "بعد آخر أجل تنشر الإدارة لوائح متتالية: المقبولون لاجتياز الكتابي (أحيانا بعد انتقاء أولي)، ثم المقبولون لاجتياز الشفوي أو الاختبار التطبيقي، ثم النتائج النهائية مع لائحة انتظار في الغالب. تنشر هذه اللوائح على بوابة التشغيل العمومي وموقع الإدارة، وفي أغلب القرارات يعتبر النشر بمثابة استدعاء، فتابعها بانتظام."
          ]
        },
        {
          "title": "لم تجد اسمك؟",
          "paragraphs": [
            "تأكد أنك تطلع على اللائحة الصحيحة: نفس المباراة والتخصص ومركز الامتحان، وابحث برقم الترشيح أو رقم البطاقة الوطنية. وإذا كان ملفك كاملا ومطابقا، فاتصل كتابة بالإدارة بسرعة مع إثبات الإيداع."
          ]
        },
        {
          "title": "اللائحة الرئيسية ولائحة الانتظار",
          "paragraphs": [
            "تضم اللائحة الرئيسية عددا من المترشحين يساوي عدد المناصب حسب الترتيب، وتضم لائحة الانتظار من يليهم، ويمكن المناداة عليهم إذا تخلى أحد الناجحين. شروط المناداة ومدة صلاحية اللائحة يحددها التنظيم ونص المباراة."
          ]
        },
        {
          "title": "الملف الإداري والتعيين",
          "bullets": [
            "بعد النجاح يطلب ملف توظيف داخل أجل محدد: نسخ مصادق عليها من الشهادات، نسخة البطاقة الوطنية، عقد الازدياد، البطاقة الأنثروبومترية أو السجل العدلي، شهادات طبية، صور، ورقم الحساب البنكي، حسب ما تطلبه الإدارة.",
            "يعين المترشح عادة بصفة متدرب، وتحدد مدة التدريب وشروطه بالنظام الأساسي، ثم يرسم في درجته إذا كانت طريقة عمله مرضية.",
            "إذا نجحت في أكثر من مباراة، أخبر كتابة الإدارات التي تتخلى عنها ليتم استدعاء من يليك."
          ]
        }
      ],
      "links": [
        {
          "href": "/concours",
          "text": "تتبع المباريات ولوائحها على كونكور"
        },
        {
          "href": "/guides/deroulement-concours-fonction-publique-maroc",
          "text": "دليل: كيف تمر مباراة التوظيف"
        },
        {
          "href": "/guides/reussir-ecrit-oral-concours-maroc",
          "text": "دليل: كيف تنجح في الكتابي والشفوي"
        }
      ]
    }
  },
  {
    "slug": "culture-generale-concours-maroc-themes",
    "title": "Culture générale pour les concours au Maroc : les thèmes à réviser",
    "description": "Constitution de 2011, Parlement et gouvernement, régionalisation avancée, textes clés de l'administration, grands chantiers du pays : les thèmes qui reviennent dans les QCM et les sujets généraux, et comment les réviser.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Pourquoi la culture générale compte autant",
        "paragraphs": [
          "De nombreux concours de la fonction publique comportent une épreuve de culture générale ou un « sujet général », et les QCM mélangent souvent questions de spécialité et questions sur les institutions et l'administration. Le jury vérifie que le futur fonctionnaire connaît le cadre dans lequel il va travailler.",
          "Inutile de tout savoir : les mêmes thèmes reviennent d'un concours à l'autre. Une fiche d'une page par thème, complétée par des QCM réguliers, suffit à couvrir l'essentiel. Révisez toujours à partir de sources officielles."
        ]
      },
      {
        "title": "1. La Constitution de 2011 et les institutions",
        "bullets": [
          "La Constitution actuelle a été adoptée par référendum le 1er juillet 2011.",
          "Le Parlement compte deux chambres : la Chambre des représentants et la Chambre des conseillers.",
          "Le Roi nomme le Chef du gouvernement au sein du parti politique arrivé en tête des élections des membres de la Chambre des représentants (article 47).",
          "La Cour constitutionnelle contrôle la conformité des lois à la Constitution ; la Cour des comptes contrôle les finances publiques.",
          "Des instances de protection des droits et de bonne gouvernance sont prévues par la Constitution, comme le Conseil national des droits de l'Homme, le Médiateur, la HACA, le Conseil de la concurrence ou l'Instance nationale de la probité, de la prévention et de la lutte contre la corruption."
        ]
      },
      {
        "title": "2. La régionalisation avancée et les collectivités territoriales",
        "paragraphs": [
          "Depuis 2015, le Maroc compte 12 régions. Les collectivités territoriales (régions, préfectures et provinces, communes) sont régies par trois lois organiques de 2015 : la loi organique n° 111-14 relative aux régions, la loi organique n° 112-14 relative aux préfectures et provinces et la loi organique n° 113-14 relative aux communes.",
          "Ces textes sont incontournables pour tous les concours des communes, provinces et régions : compétences propres, partagées et transférées, organes élus, rôle des walis et gouverneurs. La Charte nationale de la déconcentration administrative (décret n° 2-17-618 de 2018) complète ce cadre côté services de l'État."
        ]
      },
      {
        "title": "3. Les textes clés de l'administration",
        "bullets": [
          "Le statut général de la fonction publique (dahir n° 1-58-008 du 24 février 1958) : droits et obligations du fonctionnaire.",
          "La loi n° 55-19 relative à la simplification des procédures et des formalités administratives.",
          "La loi n° 54-19 portant Charte des services publics.",
          "La loi n° 31-13 relative au droit d'accès à l'information.",
          "La loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel (contrôle par la CNDP)."
        ]
      },
      {
        "title": "4. Les grands chantiers du pays",
        "bullets": [
          "Le Nouveau modèle de développement, dont le rapport a été présenté en 2021.",
          "La généralisation de la protection sociale, encadrée par la loi-cadre n° 09-21.",
          "L'Initiative nationale pour le développement humain (INDH), lancée en 2005.",
          "La stratégie agricole Génération Green 2020-2030.",
          "L'organisation conjointe de la Coupe du monde de football 2030 avec l'Espagne et le Portugal."
        ]
      },
      {
        "title": "5. L'actualité de votre futur employeur",
        "paragraphs": [
          "Au-delà des grands thèmes, le jury apprécie qu'un candidat connaisse l'administration qui recrute : ses missions, ses établissements, ses projets récents. Avant l'écrit et surtout avant l'oral, lisez la présentation et les actualités sur le site officiel de l'administration, ainsi que les textes qui la régissent (souvent cités dans le préambule de l'arrêté du concours)."
        ]
      },
      {
        "title": "Comment réviser efficacement",
        "bullets": [
          "Une fiche d'une page par thème, avec les dates, les numéros de textes et les idées clés.",
          "Des QCM chaque jour pour mémoriser par l'essai plutôt que par la relecture.",
          "Des sources fiables : portail national (maroc.ma), Secrétariat général du gouvernement (sgg.gov.ma), sites des ministères, agence MAP.",
          "Pour le sujet général : s'entraîner à construire un plan en deux ou trois parties avec des exemples marocains précis."
        ]
      }
    ],
    "links": [
      {
        "href": "/preparation",
        "text": "QCM corrigés de culture générale et de spécialité"
      },
      {
        "href": "/guides/planning-revision-concours-4-semaines",
        "text": "Guide : préparer un concours en 4 semaines"
      },
      {
        "href": "/guides/reussir-ecrit-oral-concours-maroc",
        "text": "Guide : réussir l'écrit et l'oral"
      }
    ],
    "ar": {
      "title": "الثقافة العامة لمباريات المغرب: المحاور التي يجب مراجعتها",
      "description": "دستور 2011، البرلمان والحكومة، الجهوية المتقدمة، النصوص الأساسية للإدارة، والأوراش الكبرى: المحاور التي تتكرر في الأسئلة والمواضيع العامة، وكيف تراجعها.",
      "sections": [
        {
          "title": "لماذا الثقافة العامة مهمة؟",
          "paragraphs": [
            "كثير من مباريات الوظيفة العمومية تتضمن موضوعا عاما أو أسئلة حول المؤسسات والإدارة، لأن اللجنة تريد التأكد من أن الموظف المقبل يعرف الإطار الذي سيعمل فيه. المحاور نفسها تتكرر، وتكفي بطاقة من صفحة لكل محور مع أسئلة يومية، انطلاقا من مصادر رسمية."
          ]
        },
        {
          "title": "الدستور والمؤسسات",
          "bullets": [
            "اعتمد الدستور الحالي بالاستفتاء في فاتح يوليوز 2011.",
            "يتكون البرلمان من مجلس النواب ومجلس المستشارين.",
            "يعين الملك رئيس الحكومة من الحزب السياسي الذي تصدر انتخابات أعضاء مجلس النواب (الفصل 47).",
            "المحكمة الدستورية تراقب دستورية القوانين، والمجلس الأعلى للحسابات يراقب المالية العمومية.",
            "هيئات حماية الحقوق والحكامة الجيدة: المجلس الوطني لحقوق الإنسان، الوسيط، الهيئة العليا للاتصال السمعي البصري، مجلس المنافسة، الهيئة الوطنية للنزاهة والوقاية من الرشوة ومحاربتها."
          ]
        },
        {
          "title": "الجهوية المتقدمة والنصوص الأساسية",
          "bullets": [
            "منذ 2015 يضم المغرب 12 جهة، وتؤطر الجماعات الترابية القوانين التنظيمية 111.14 (الجهات) و112.14 (العمالات والأقاليم) و113.14 (الجماعات).",
            "الميثاق الوطني للاتمركز الإداري (المرسوم رقم 2.17.618 لسنة 2018).",
            "النظام الأساسي العام للوظيفة العمومية (ظهير 24 فبراير 1958).",
            "القانون 55.19 المتعلق بتبسيط المساطر والإجراءات الإدارية، والقانون 54.19 بمثابة ميثاق المرافق العمومية.",
            "القانون 31.13 المتعلق بالحق في الحصول على المعلومات، والقانون 09.08 المتعلق بحماية المعطيات الشخصية."
          ]
        },
        {
          "title": "الأوراش الكبرى وطريقة المراجعة",
          "bullets": [
            "النموذج التنموي الجديد (تقرير 2021)، وتعميم الحماية الاجتماعية (القانون الإطار 09.21)، والمبادرة الوطنية للتنمية البشرية (2005)، واستراتيجية الجيل الأخضر 2020-2030، وتنظيم كأس العالم 2030 مع إسبانيا والبرتغال.",
            "تعرّف على الإدارة التي توظف: مهامها ومشاريعها من موقعها الرسمي.",
            "مصادر موثوقة: البوابة الوطنية، الأمانة العامة للحكومة، مواقع الوزارات، وكالة المغرب العربي للأنباء."
          ]
        }
      ],
      "links": [
        {
          "href": "/preparation",
          "text": "أسئلة مصححة في الثقافة العامة والتخصص"
        },
        {
          "href": "/guides/planning-revision-concours-4-semaines",
          "text": "دليل: التحضير في 4 أسابيع"
        },
        {
          "href": "/guides/reussir-ecrit-oral-concours-maroc",
          "text": "دليل: كيف تنجح في الكتابي والشفوي"
        }
      ]
    }
  },
  {
    "slug": "questions-oral-jury-concours-maroc",
    "title": "L'oral d'un concours public : 25 questions fréquentes du jury et comment y répondre",
    "description": "Présentation, motivation, connaissance de l'administration, mises en situation, questions de spécialité et pièges : les questions qui reviennent à l'oral des concours au Maroc, avec la méthode pour bâtir des réponses solides.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Ce que le jury cherche vraiment",
        "paragraphs": [
          "L'oral n'est pas un second écrit. En 15 à 30 minutes, le jury veut savoir si vous pourrez exercer les missions du poste : compréhension du métier, sens du service public, capacité à raisonner sous pression, comportement. Une bonne réponse est rarement la plus longue : c'est celle qui est claire, honnête et reliée au poste.",
          "Préparez donc moins de « réponses par cœur » que des idées et des exemples personnels que vous pourrez adapter. Un jury repère vite un texte récité, et il pose alors une question de relance pour sortir du script."
        ]
      },
      {
        "title": "1. Se présenter et parler de son parcours",
        "bullets": [
          "« Présentez-vous. » Deux minutes : diplôme, expériences utiles au poste, une qualité illustrée par un fait, et pourquoi ce concours.",
          "« Pourquoi avez-vous choisi cette formation ? » Reliez votre choix à un intérêt réel, puis au métier visé.",
          "« Qu'avez-vous fait depuis votre diplôme ? » Valorisez stages, emplois, formations, bénévolat : tout ce qui montre que vous avez été actif.",
          "« Quel est votre point faible ? » Un vrai point à améliorer, sans lien direct avec le cœur du poste, et ce que vous faites pour progresser.",
          "« Citez une réussite dont vous êtes fier. » Situation, action, résultat, en une minute."
        ]
      },
      {
        "title": "2. La motivation pour le poste et le service public",
        "bullets": [
          "« Pourquoi voulez-vous travailler dans la fonction publique ? » Parlez de service rendu aux citoyens, de stabilité des missions et d'intérêt pour le métier, pas seulement de sécurité de l'emploi.",
          "« Pourquoi cette administration ? » Montrez que vous connaissez ses missions et un projet récent.",
          "« Si vous êtes admis à un autre concours, que ferez-vous ? » Restez honnête : vous avez candidaté à des postes proches de votre profil, et celui-ci vous intéresse pour des raisons précises.",
          "« Accepteriez-vous une affectation loin de chez vous ? » Vérifiez avant l'oral les lieux d'affectation prévus par l'arrêté, et répondez en cohérence.",
          "« Où vous voyez-vous dans cinq ans ? » Dans le même service, plus compétent, éventuellement avec des responsabilités, grâce à la formation et à l'avancement."
        ]
      },
      {
        "title": "3. Connaître l'administration et son environnement",
        "bullets": [
          "« Quelles sont les missions de notre administration ? » Révisez son texte d'organisation, souvent cité dans le préambule de l'arrêté du concours.",
          "« Citez un projet ou une réforme récente du secteur. » Lisez les actualités sur le site officiel les jours précédents.",
          "« Quelles sont les obligations du fonctionnaire ? » Secret professionnel, discrétion, neutralité, probité, obéissance hiérarchique dans le cadre de la loi, assiduité.",
          "« Que savez-vous de la régionalisation avancée ? » Les 12 régions et les trois lois organiques de 2015 sur les collectivités territoriales.",
          "« Qu'est-ce que la simplification des procédures administratives ? » La loi n° 55-19 et ses principes : moins de pièces, délais connus, guichet et procédures en ligne."
        ]
      },
      {
        "title": "4. Les mises en situation",
        "paragraphs": [
          "Le jury décrit un cas pratique pour tester votre jugement : un usager mécontent, une erreur dans un dossier, un supérieur absent au moment d'une urgence, une demande irrégulière. Méthode : reformulez la situation, rappelez la règle ou le principe en jeu (légalité, égalité des usagers, hiérarchie), proposez une action concrète et graduée, puis dites comment vous rendriez compte."
        ],
        "bullets": [
          "« Un usager vous propose de l'argent pour accélérer son dossier. » Refus clair, rappel de la loi, information de la hiérarchie.",
          "« Vous constatez une erreur commise par un collègue. » La signaler avec tact, chercher la correction, informer le responsable si nécessaire.",
          "« Votre chef vous demande une tâche contraire à la réglementation. » Exprimer respectueusement la difficulté et demander une instruction écrite ; ne pas exécuter un ordre manifestement illégal.",
          "« Un usager devient agressif. » Rester calme, écouter, recentrer sur la solution, faire appel à un responsable si la situation dégénère.",
          "« Deux tâches urgentes en même temps. » Prioriser selon l'échéance et l'impact, informer, demander un arbitrage si besoin."
        ]
      },
      {
        "title": "5. La spécialité et les questions pièges",
        "bullets": [
          "Questions techniques de base du métier : révisez les notions fondamentales de votre diplôme liées aux missions du poste.",
          "« Vous ne connaissez pas la réponse. » Dites-le simplement, puis montrez comment vous la chercheriez : un jury préfère l'honnêteté à l'invention.",
          "« Le jury vous contredit. » Gardez votre calme, réexpliquez votre raisonnement ; s'il a raison, reconnaissez-le.",
          "Questions d'actualité : choisissez des sources officielles et évitez les opinions politiques tranchées.",
          "« Avez-vous des questions ? » Préparez-en une sur les missions ou la formation à la prise de poste."
        ]
      },
      {
        "title": "Préparer son oral en une semaine",
        "bullets": [
          "Jour 1 : écrire sa présentation de deux minutes et la chronométrer.",
          "Jours 2 et 3 : fiche sur l'administration (missions, organisation, projets) et sur le statut du fonctionnaire.",
          "Jours 4 et 5 : réponses aux 25 questions, à voix haute, avec un proche qui joue le jury.",
          "Jour 6 : une simulation complète de 20 minutes, avec questions surprises.",
          "Jour 7 : repos, tenue prête, convocation et pièce d'identité vérifiées."
        ]
      }
    ],
    "links": [
      {
        "href": "/preparation/concours-reussir-oral",
        "text": "Dossier : réussir l'oral (questions du jury, stress, CV)"
      },
      {
        "href": "/guides/reussir-ecrit-oral-concours-maroc",
        "text": "Guide : réussir l'écrit et l'oral"
      },
      {
        "href": "/guides/culture-generale-concours-maroc-themes",
        "text": "Guide : culture générale pour les concours"
      }
    ],
    "ar": {
      "title": "الشفوي في المباريات العمومية: 25 سؤالا متكررا من اللجنة وكيف تجيب عنها",
      "description": "التقديم، الحافز، معرفة الإدارة، الوضعيات، أسئلة التخصص والأسئلة المحرجة: الأسئلة التي تتكرر في الشفوي وطريقة بناء أجوبة قوية.",
      "sections": [
        {
          "title": "ماذا تبحث عنه اللجنة؟",
          "paragraphs": [
            "في 15 إلى 30 دقيقة تريد اللجنة أن تعرف هل تستطيع القيام بمهام المنصب: فهم المهنة، روح المرفق العمومي، التفكير تحت الضغط والسلوك. الجواب الجيد واضح وصادق ومرتبط بالمنصب، وليس نصا محفوظا."
          ]
        },
        {
          "title": "أسئلة التقديم والحافز",
          "bullets": [
            "قدّم نفسك: دقيقتان عن الشهادة والتجارب المفيدة وصفة مع مثال وسبب اختيار المباراة.",
            "لماذا الوظيفة العمومية؟ تحدث عن خدمة المواطن والاهتمام بالمهنة، وليس فقط عن الاستقرار.",
            "لماذا هذه الإدارة؟ أظهر معرفتك بمهامها ومشروع حديث لها.",
            "هل تقبل التعيين بعيدا عن مدينتك؟ اطلع مسبقا على أماكن التعيين في القرار.",
            "ما هي نقطة ضعفك؟ نقطة حقيقية لا تمس جوهر المنصب، مع ما تفعله لتحسينها."
          ]
        },
        {
          "title": "معرفة الإدارة والوضعيات",
          "bullets": [
            "مهام الإدارة: راجع النص المنظم لها، المذكور غالبا في ديباجة القرار.",
            "واجبات الموظف: كتمان السر المهني، الحياد، النزاهة، احترام التسلسل الإداري في إطار القانون، المواظبة.",
            "مرتفق يعرض عليك المال لتسريع ملفه: رفض واضح وتذكير بالقانون وإخبار الرئيس.",
            "رئيسك يطلب منك عملا مخالفا للقانون: عبّر عن الإشكال باحترام واطلب تعليمات مكتوبة.",
            "لا تعرف الجواب؟ قل ذلك بصراحة وبيّن كيف ستبحث عنه."
          ]
        },
        {
          "title": "التحضير في أسبوع",
          "bullets": [
            "اليوم 1: كتابة التقديم وضبط مدته.",
            "اليومان 2 و3: بطاقة عن الإدارة وعن النظام الأساسي للموظف.",
            "اليومان 4 و5: الإجابة بصوت مرتفع مع شخص يلعب دور اللجنة.",
            "اليوم 6: محاكاة كاملة مدتها 20 دقيقة.",
            "اليوم 7: راحة وتجهيز الوثائق."
          ]
        }
      ],
      "links": [
        {
          "href": "/preparation/concours-reussir-oral",
          "text": "ملف: النجاح في الشفوي"
        },
        {
          "href": "/guides/reussir-ecrit-oral-concours-maroc",
          "text": "دليل: كيف تنجح في الكتابي والشفوي"
        }
      ]
    }
  },
  {
    "slug": "dissertation-sujet-general-concours-maroc",
    "title": "Réussir le sujet général (dissertation) d'un concours : méthode, plan et exemple",
    "description": "Analyser le sujet, trouver la problématique, construire un plan en deux ou trois parties, rédiger l'introduction et la conclusion, gérer le temps : la méthode complète du sujet général, avec un exemple de plan commenté.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Ce que l'on attend d'une copie",
        "paragraphs": [
          "Le sujet général (ou dissertation) évalue votre capacité à réfléchir de façon organisée sur une question d'intérêt public : administration, société, économie, développement. Le correcteur ne cherche pas une encyclopédie, mais une copie structurée, argumentée, illustrée d'exemples précis et écrite dans une langue correcte.",
          "Une copie moyenne récite des connaissances ; une bonne copie répond à une question. Toute la méthode consiste donc à transformer le sujet en problème, puis à y répondre étape par étape."
        ]
      },
      {
        "title": "Étape 1 : analyser le sujet (10 minutes)",
        "paragraphs": [
          "Lisez le sujet deux fois et soulignez chaque mot clé. Définissez-les au brouillon : un même mot peut avoir plusieurs sens (par exemple « gouvernance », « proximité », « digitalisation »). Repérez la consigne : « analysez », « discutez », « dans quelle mesure… » n'appellent pas le même traitement.",
          "Délimitez ensuite le sujet dans l'espace (le Maroc, le monde), dans le temps (depuis la Constitution de 2011, depuis la régionalisation de 2015…) et dans le champ (administration centrale, collectivités, entreprises publiques). Un sujet bien délimité évite le hors-sujet."
        ]
      },
      {
        "title": "Étape 2 : la problématique",
        "paragraphs": [
          "La problématique est la question centrale à laquelle votre copie va répondre. Elle naît d'une tension : un objectif et ses limites, un progrès et ses défis, une réforme et sa mise en œuvre. Formulez-la en une phrase interrogative simple.",
          "Exemple de sujet : « La digitalisation de l'administration au service de l'usager ». Problématique possible : dans quelle mesure la transformation numérique améliore-t-elle réellement la relation entre l'administration et les citoyens, et à quelles conditions ?"
        ]
      },
      {
        "title": "Étape 3 : le plan",
        "paragraphs": [
          "Deux grandes parties, chacune divisée en deux sous-parties, suffisent dans la plupart des concours. Les plans classiques : constat puis perspectives ; avantages puis limites et solutions ; objectifs puis moyens. Chaque partie doit répondre à une partie de la problématique, pas seulement ranger des idées."
        ],
        "bullets": [
          "I. Un levier réel de modernisation de la relation avec l'usager : A. Des procédures plus simples et plus rapides (services en ligne, réduction des pièces, principes de la loi n° 55-19) ; B. Plus de transparence et de traçabilité (suivi des demandes, accès à l'information).",
          "II. Des conditions à réunir pour qu'elle profite à tous : A. Les limites (fracture numérique, inégal accès à Internet, besoin d'accompagnement) ; B. Les solutions (guichets d'accompagnement, formation des agents, sécurité et protection des données au sens de la loi n° 09-08)."
        ]
      },
      {
        "title": "Étape 4 : l'introduction et la conclusion",
        "paragraphs": [
          "L'introduction tient en un paragraphe : une accroche liée au sujet (un fait, un texte, un enjeu), la définition des termes, la problématique, puis l'annonce du plan. Rédigez-la au propre en dernier si vous manquez d'inspiration au début, mais placez-la bien en tête de copie.",
          "La conclusion répond clairement à la problématique en deux ou trois phrases, puis ouvre sur une perspective plus large. N'y ajoutez pas d'argument nouveau."
        ]
      },
      {
        "title": "Étape 5 : rédiger et gérer le temps",
        "bullets": [
          "Pour une épreuve de 3 heures : 30 à 40 minutes de brouillon (analyse, problématique, plan détaillé), 2 heures de rédaction, 15 minutes de relecture.",
          "Un paragraphe = une idée : une phrase d'annonce, une explication, un exemple précis, une phrase de transition.",
          "Des exemples marocains datés et exacts valent mieux que des généralités ; n'inventez jamais un chiffre.",
          "Soignez la présentation : sauter une ligne entre les parties, écriture lisible, pas de ratures massives.",
          "Relisez l'orthographe, les accords et la ponctuation : la langue fait partie de la note."
        ]
      },
      {
        "title": "Les erreurs qui coûtent le plus cher",
        "bullets": [
          "Le hors-sujet, souvent dû à une mauvaise définition des termes.",
          "Une copie sans plan apparent.",
          "Le catalogue de connaissances sans réponse à la question.",
          "Une conclusion absente faute de temps.",
          "Les opinions politiques tranchées au lieu d'une analyse équilibrée."
        ]
      }
    ],
    "links": [
      {
        "href": "/guides/culture-generale-concours-maroc-themes",
        "text": "Guide : culture générale pour les concours"
      },
      {
        "href": "/guides/planning-revision-concours-4-semaines",
        "text": "Guide : préparer un concours en 4 semaines"
      },
      {
        "href": "/preparation",
        "text": "Sujets et corrigés pour s'entraîner"
      }
    ],
    "ar": {
      "title": "النجاح في الموضوع العام (الإنشاء) في المباريات: الطريقة والتصميم ومثال",
      "description": "تحليل الموضوع، الإشكالية، تصميم من جزأين أو ثلاثة، المقدمة والخاتمة، وتدبير الوقت، مع مثال لتصميم مشروح.",
      "sections": [
        {
          "title": "ماذا ينتظر المصحح؟",
          "paragraphs": [
            "ورقة منظمة ومعللة ومدعمة بأمثلة دقيقة ولغة سليمة، تجيب عن سؤال وليس سردا للمعارف."
          ]
        },
        {
          "title": "الخطوات",
          "bullets": [
            "تحليل الموضوع (10 دقائق): قراءة مرتين، تحديد الكلمات المفتاحية وتعريفها، وتحديد الإطار المكاني والزمني.",
            "الإشكالية: سؤال مركزي يولد من توتر بين هدف وحدوده، أو إصلاح وتنزيله.",
            "التصميم: جزآن بفرعين لكل منهما، وكل جزء يجيب عن جانب من الإشكالية.",
            "المقدمة: تمهيد، تعريف المفاهيم، الإشكالية، الإعلان عن التصميم. الخاتمة: جواب واضح وانفتاح.",
            "لاختبار من 3 ساعات: 30 إلى 40 دقيقة للمسودة، ساعتان للتحرير، و15 دقيقة للمراجعة."
          ]
        },
        {
          "title": "مثال: رقمنة الإدارة في خدمة المرتفق",
          "bullets": [
            "الإشكالية: إلى أي حد يحسن التحول الرقمي العلاقة بين الإدارة والمواطن، وبأي شروط؟",
            "الجزء الأول: رافعة حقيقية للتحديث (تبسيط المساطر وفق القانون 55.19، الشفافية وتتبع الطلبات).",
            "الجزء الثاني: شروط استفادة الجميع (الفجوة الرقمية والمواكبة، تكوين الموظفين وحماية المعطيات وفق القانون 09.08)."
          ]
        },
        {
          "title": "أخطاء مكلفة",
          "bullets": [
            "الخروج عن الموضوع.",
            "غياب التصميم.",
            "سرد المعارف دون جواب.",
            "غياب الخاتمة بسبب ضيق الوقت.",
            "آراء سياسية حادة بدل التحليل المتوازن."
          ]
        }
      ],
      "links": [
        {
          "href": "/guides/culture-generale-concours-maroc-themes",
          "text": "دليل: الثقافة العامة للمباريات"
        },
        {
          "href": "/preparation",
          "text": "مواضيع وتصحيحات للتدرب"
        }
      ]
    }
  },
  {
    "slug": "lettre-motivation-cv-concours-maroc",
    "title": "Lettre de motivation et CV pour un concours public : modèles et conseils",
    "description": "Quand l'administration les demande, à quoi ils servent pour la présélection et l'oral, le plan d'une lettre de motivation efficace et la structure d'un CV clair d'une page, avec les erreurs à éviter.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Quand les demande-t-on ?",
        "paragraphs": [
          "Tous les concours ne demandent pas de lettre ni de CV : la liste des pièces de l'arrêté fait foi. On les rencontre surtout pour les établissements et entreprises publics, les postes de cadres et les recrutements avec présélection sur dossier. Même quand ils ne sont pas exigés, préparer un CV vous aide pour l'oral : le jury pose souvent des questions sur votre parcours.",
          "Lorsqu'ils servent à la présélection, ces documents sont lus vite : en quelques dizaines de secondes, le lecteur doit voir que votre profil correspond au poste. La clarté compte plus que la longueur."
        ]
      },
      {
        "title": "Le plan d'une lettre de motivation efficace",
        "paragraphs": [
          "Une page, quatre paragraphes courts, adressée à l'autorité indiquée dans l'avis, avec la référence du concours."
        ],
        "bullets": [
          "Paragraphe 1 : l'objet. Le poste, la référence du concours et la source de l'annonce.",
          "Paragraphe 2 : vous. Votre diplôme exact (celui demandé par l'avis) et l'expérience ou les compétences les plus utiles au poste, avec un exemple concret.",
          "Paragraphe 3 : eux. Ce qui vous attire dans les missions de cette administration ; citez une mission ou un projet réel tiré de son site officiel.",
          "Paragraphe 4 : la conclusion. Votre disponibilité pour les épreuves et une formule de politesse sobre."
        ]
      },
      {
        "title": "Le CV : une page, lisible, vérifiable",
        "bullets": [
          "En-tête : nom, téléphone, e-mail professionnel, ville. Pas besoin de photo sauf si l'avis la demande.",
          "Formation : du plus récent au plus ancien, avec l'intitulé exact du diplôme, l'établissement, l'année et la mention.",
          "Expérience : stages et emplois avec dates, structure et deux ou trois réalisations concrètes chacun.",
          "Compétences : langues (niveau honnête), informatique (logiciels précis), compétences techniques du métier.",
          "Activités : bénévolat ou associations si elles montrent un engagement utile au service public.",
          "Tout doit être vérifiable : n'ajoutez aucune information que vous ne pourriez pas justifier par un document."
        ]
      },
      {
        "title": "Adapter à chaque concours",
        "paragraphs": [
          "Ne réutilisez pas la même lettre partout. Reprenez les mots de l'avis (intitulé du poste, spécialité, missions) et mettez en avant les expériences qui s'en rapprochent le plus. Pour un poste technique, détaillez les outils et réalisations ; pour un poste administratif, la rédaction, l'organisation et le contact avec le public."
        ]
      },
      {
        "title": "Les erreurs à éviter",
        "bullets": [
          "Fautes d'orthographe ou nom de l'administration mal écrit.",
          "Lettre générique sans référence au poste.",
          "CV de plusieurs pages ou trop chargé.",
          "Intitulé de diplôme différent de celui des pièces justificatives.",
          "Fichier mal nommé ou illisible en dépôt en ligne : préférez un PDF nommé « Nom_Prenom_CV.pdf »."
        ]
      }
    ],
    "links": [
      {
        "href": "/guides/dossier-candidature-concours-maroc",
        "text": "Guide : constituer son dossier de candidature"
      },
      {
        "href": "/guides/questions-oral-jury-concours-maroc",
        "text": "Guide : 25 questions fréquentes à l'oral"
      },
      {
        "href": "/concours",
        "text": "Les concours ouverts"
      }
    ],
    "ar": {
      "title": "رسالة التحفيز والسيرة الذاتية للمباريات العمومية: نماذج ونصائح",
      "description": "متى تطلبها الإدارة، ودورها في الانتقاء والشفوي، وتصميم رسالة تحفيز فعالة وسيرة ذاتية واضحة من صفحة واحدة، والأخطاء التي يجب تجنبها.",
      "sections": [
        {
          "title": "متى تطلب؟",
          "paragraphs": [
            "لائحة وثائق القرار هي المرجع. تطلب غالبا في المؤسسات والمقاولات العمومية ومناصب الأطر والانتقاء على الملف. وحتى إن لم تطلب، فالسيرة الذاتية تساعدك في الشفوي."
          ]
        },
        {
          "title": "رسالة التحفيز في أربع فقرات",
          "bullets": [
            "الموضوع: المنصب ومرجع المباراة.",
            "أنت: شهادتك كما يطلبها الإعلان، وأهم تجربة أو كفاءة مع مثال.",
            "هم: ما يجذبك في مهام الإدارة مع مهمة أو مشروع حقيقي.",
            "الخاتمة: استعدادك لاجتياز الاختبارات وعبارة مهذبة."
          ]
        },
        {
          "title": "السيرة الذاتية",
          "bullets": [
            "صفحة واحدة: المعلومات الشخصية، التكوين بالتسمية الدقيقة للشهادة، التجارب مع الإنجازات، الكفاءات واللغات.",
            "كل معلومة يجب أن تكون قابلة للإثبات.",
            "كيّف الرسالة والسيرة مع كل مباراة باستعمال كلمات الإعلان.",
            "احفظ الملف بصيغة PDF باسم واضح."
          ]
        }
      ],
      "links": [
        {
          "href": "/guides/dossier-candidature-concours-maroc",
          "text": "دليل: كيف تُعدّ ملف الترشيح"
        },
        {
          "href": "/guides/questions-oral-jury-concours-maroc",
          "text": "دليل: 25 سؤالا متكررا في الشفوي"
        }
      ]
    }
  },
  {
    "slug": "concours-collectivites-territoriales-communes-maroc",
    "title": "Concours des communes, provinces et régions : ce qu'il faut savoir",
    "description": "Qui recrute dans les collectivités territoriales, les textes qui encadrent leurs concours, les compétences des communes et des régions à réviser, et les particularités des avis publiés par les collectivités.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Des recrutements nombreux et proches de chez vous",
        "paragraphs": [
          "Les collectivités territoriales (communes, préfectures et provinces, régions) recrutent régulièrement des administrateurs, techniciens, ingénieurs, adjoints et autres cadres. Leurs avis sont publiés sur le portail de l'emploi public comme ceux de l'État. Pour de nombreux candidats, ce sont des postes proches de leur ville, avec un nombre de places souvent réduit par avis mais des concours fréquents."
        ]
      },
      {
        "title": "Les textes à connaître",
        "paragraphs": [
          "Les collectivités sont régies par trois lois organiques de 2015 : n° 111-14 relative aux régions, n° 112-14 relative aux préfectures et provinces, et n° 113-14 relative aux communes. Pour les concours, les conditions et programmes sont fixés par l'arrêté du ministre de l'Intérieur n° 1168.24 du 6 mai 2024, que les arrêtés des collectivités citent dans leur préambule.",
          "Ces textes ne servent pas qu'à comprendre l'avis : ils sont au cœur du programme. Les épreuves portent souvent sur les compétences et le fonctionnement des collectivités, en plus de la spécialité."
        ]
      },
      {
        "title": "Les compétences à réviser",
        "bullets": [
          "La commune : services publics de proximité, notamment la distribution d'eau potable et d'électricité, l'assainissement, la collecte et le traitement des déchets, l'éclairage public, le transport public urbain, la circulation, les marchés communaux, les abattoirs et les cimetières, ainsi que l'urbanisme de proximité.",
          "La préfecture et la province : le développement social, notamment en milieu rural, et la mutualisation entre communes.",
          "La région : le développement économique, social et culturel intégré et durable, l'aménagement du territoire, la formation professionnelle et l'attractivité.",
          "Les trois catégories de compétences : propres, partagées avec l'État et transférées par l'État.",
          "Les organes : conseil élu, président, bureau, commissions ; le rôle des walis et gouverneurs (contrôle administratif)."
        ]
      },
      {
        "title": "Les particularités des avis de collectivités",
        "bullets": [
          "Peu de postes par avis, parfois un seul : lisez la spécialité exacte.",
          "Dépôt souvent sur place ou par courrier au siège de la collectivité, ou via une plateforme indiquée : vérifiez le mode et l'heure limite.",
          "Des écrits sur les compétences de la collectivité et sur la spécialité, puis un oral devant un jury.",
          "Une publication des listes sur le portail et sur le site ou au siège de la collectivité.",
          "Des affectations dans la collectivité elle-même : renseignez-vous sur ses projets avant l'oral."
        ]
      },
      {
        "title": "Comment se préparer",
        "paragraphs": [
          "Lisez les trois lois organiques au moins pour les titres consacrés aux compétences et aux organes, et faites une fiche par collectivité. Entraînez-vous avec des QCM portant sur ces textes. Pour l'oral, préparez une fiche sur la collectivité qui recrute : population, projets, plan d'action, services. Le programme d'action de la commune ou le programme de développement régional sont de bonnes sources lorsqu'ils sont publiés."
        ]
      }
    ],
    "links": [
      {
        "href": "/preparation",
        "text": "QCM et dossiers de préparation"
      },
      {
        "href": "/guides/culture-generale-concours-maroc-themes",
        "text": "Guide : culture générale (régionalisation, textes clés)"
      },
      {
        "href": "/guides/lire-arrete-concours-maroc",
        "text": "Guide : lire un arrêté de concours"
      }
    ],
    "ar": {
      "title": "مباريات الجماعات والعمالات والأقاليم والجهات: ما يجب معرفته",
      "description": "من يوظف في الجماعات الترابية، والنصوص المؤطرة لمبارياتها، واختصاصات الجماعات والجهات التي يجب مراجعتها، وخصوصيات إعلاناتها.",
      "sections": [
        {
          "title": "توظيفات قريبة منك",
          "paragraphs": [
            "توظف الجماعات الترابية بانتظام متصرفين وتقنيين ومهندسين ومساعدين، وتنشر إعلاناتها على بوابة التشغيل العمومي. عدد المناصب في كل إعلان قليل، لكن المباريات متكررة."
          ]
        },
        {
          "title": "النصوص والاختصاصات",
          "bullets": [
            "القوانين التنظيمية لسنة 2015: 111.14 (الجهات)، 112.14 (العمالات والأقاليم)، 113.14 (الجماعات).",
            "قرار وزير الداخلية رقم 1168.24 الصادر في 6 ماي 2024 يحدد شروط وبرامج المباريات.",
            "الجماعة: المرافق العمومية للقرب، كتوزيع الماء والكهرباء، والتطهير، وجمع النفايات، والإنارة العمومية، والنقل الحضري، والأسواق، والمجازر، والمقابر.",
            "العمالة والإقليم: التنمية الاجتماعية خاصة في الوسط القروي.",
            "الجهة: التنمية الاقتصادية والاجتماعية والثقافية المندمجة والمستدامة، وإعداد التراب، والتكوين المهني.",
            "الاختصاصات ذاتية ومشتركة مع الدولة ومنقولة منها."
          ]
        },
        {
          "title": "خصوصيات الإعلانات والتحضير",
          "bullets": [
            "مناصب قليلة لكل إعلان: اقرأ التخصص بدقة.",
            "الإيداع غالبا بمقر الجماعة أو بالبريد أو عبر منصة: تحقق من الطريقة والساعة.",
            "كتابي حول اختصاصات الجماعة والتخصص، ثم شفوي.",
            "حضّر بطاقة عن الجماعة الموظفة ومشاريعها قبل الشفوي."
          ]
        }
      ],
      "links": [
        {
          "href": "/preparation",
          "text": "أسئلة وملفات التحضير"
        },
        {
          "href": "/guides/culture-generale-concours-maroc-themes",
          "text": "دليل: الثقافة العامة للمباريات"
        }
      ]
    }
  },
  {
    "slug": "choisir-concours-selon-diplome-maroc",
    "title": "Quels concours passer selon son diplôme ? Le guide par niveau d'études",
    "description": "Bac, bac+2, licence, master, diplôme d'ingénieur : comment repérer les grades et les concours accessibles avec votre diplôme, éviter les candidatures refusées et organiser plusieurs candidatures en même temps.",
    "updatedAt": "2026-12-02",
    "sections": [
      {
        "title": "Le diplôme décide du grade",
        "paragraphs": [
          "Dans la fonction publique, chaque grade correspond à un niveau de diplôme fixé par les textes (notamment le décret n° 2-12-90 du 30 avril 2012 relatif aux diplômes exigés pour l'accès aux grades). C'est pourquoi un même concours peut être ouvert avec des grades différents selon le diplôme. Le point de départ est donc simple : savoir précisément quel diplôme vous avez, avec son intitulé exact et sa spécialité.",
          "Les correspondances les plus fréquentes sont détaillées dans notre guide sur le déroulement des concours (par exemple licence pour administrateur 3e grade, master pour administrateur 2e grade, diplôme de technicien spécialisé pour technicien 3e grade). L'avis de chaque concours reste la référence : certains acceptent des diplômes équivalents, d'autres non."
        ]
      },
      {
        "title": "Trouver les concours de votre niveau sur KounKour",
        "bullets": [
          "La page « Concours par niveau d'études » regroupe les concours ouverts par diplôme exigé.",
          "La page « Concours par grade » permet de suivre un grade précis (administrateur, technicien, ingénieur…).",
          "Les pages par organisme et par ville aident à cibler une administration ou une région.",
          "Sur chaque fiche, la rubrique « Qui peut se présenter ? » reprend le diplôme exact exigé par l'arrêté."
        ]
      },
      {
        "title": "Diplôme et spécialité : la vérification qui évite le refus",
        "paragraphs": [
          "La majorité des dossiers écartés le sont pour un diplôme ou une spécialité qui ne correspond pas. Comparez mot à mot l'intitulé de votre diplôme à celui de l'avis. Si l'avis cite plusieurs spécialités, la vôtre doit y figurer ou être clairement couverte. Pour un diplôme étranger ou privé, l'équivalence doit être reconnue officiellement avant la date limite.",
          "En cas de doute, contactez l'administration avant la date limite et gardez une trace écrite de sa réponse."
        ]
      },
      {
        "title": "Diplôme supérieur au grade demandé",
        "paragraphs": [
          "Vous pouvez en général vous présenter à un concours d'un grade inférieur à votre diplôme si l'avis le permet, mais vous serez recruté dans le grade du concours. C'est un choix stratégique : plus de concours accessibles d'un côté, un grade et une rémunération de départ inférieurs de l'autre. Réfléchissez aussi aux possibilités d'avancement prévues par le statut du corps."
        ]
      },
      {
        "title": "Organiser plusieurs candidatures",
        "bullets": [
          "Un tableau simple : concours, date limite, mode de dépôt, pièces, date de l'écrit, lien de l'arrêté.",
          "Un dossier numérique par concours avec les scans prêts (diplôme, relevés, CIN, CV).",
          "Les dates d'écrit qui se chevauchent : choisissez selon vos chances réelles et la spécialité.",
          "Les alertes KounKour pour être prévenu des nouveaux concours de votre profil.",
          "La préparation mutualisée : culture générale et institutions servent pour presque tous les concours."
        ]
      }
    ],
    "links": [
      {
        "href": "/niveaux",
        "text": "Concours par niveau d'études"
      },
      {
        "href": "/grades",
        "text": "Concours par grade"
      },
      {
        "href": "/guides/deroulement-concours-fonction-publique-maroc",
        "text": "Guide : grades, échelles et étapes du concours"
      }
    ],
    "ar": {
      "title": "أي مباريات تجتاز حسب شهادتك؟ الدليل حسب المستوى الدراسي",
      "description": "باكالوريا، باك+2، إجازة، ماستر، دبلوم مهندس: كيف تعرف الدرجات والمباريات المتاحة بشهادتك، وتتجنب رفض الترشيح، وتنظم عدة ترشيحات.",
      "sections": [
        {
          "title": "الشهادة تحدد الدرجة",
          "paragraphs": [
            "لكل درجة مستوى شهادة تحدده النصوص، خاصة المرسوم رقم 2.12.90 الصادر في 30 أبريل 2012. ابدأ بمعرفة التسمية الدقيقة لشهادتك وتخصصها، ثم قارنها بالإعلان، فهو المرجع."
          ]
        },
        {
          "title": "كيف تجد مبارياتك على كونكور",
          "bullets": [
            "صفحة المباريات حسب المستوى الدراسي.",
            "صفحة المباريات حسب الدرجة.",
            "صفحات المؤسسات والمدن.",
            "في كل بطاقة: «من يمكنه الترشح؟» مع الشهادة المطلوبة."
          ]
        },
        {
          "title": "نصائح أساسية",
          "bullets": [
            "أغلب الملفات المرفوضة سببها شهادة أو تخصص غير مطابق: قارن حرفيا.",
            "الشهادة الأجنبية أو الخاصة تحتاج معادلة رسمية قبل آخر أجل.",
            "يمكن غالبا الترشح لدرجة أدنى من شهادتك إذا سمح الإعلان، لكن التوظيف يكون في درجة المباراة.",
            "نظم ترشيحاتك في جدول: المباراة، الأجل، الوثائق، تاريخ الكتابي، رابط القرار.",
            "فعّل تنبيهات كونكور لتصلك المباريات المناسبة لملفك."
          ]
        }
      ],
      "links": [
        {
          "href": "/niveaux",
          "text": "المباريات حسب المستوى الدراسي"
        },
        {
          "href": "/grades",
          "text": "المباريات حسب الدرجة"
        }
      ]
    }
  },
];

export const guideText = (g: Guide, lang: 'fr' | 'ar'): GuideText => (lang === 'ar' ? g.ar : g);

export const findGuide = (slug: string | null) => (slug ? GUIDES.find((g) => g.slug === slug) || null : null);
