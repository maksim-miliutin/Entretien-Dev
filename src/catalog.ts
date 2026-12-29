export type Translation = [string, string, string, string];

export interface Role
{
	id: string;
	name: Translation;
	source?: string;
	questions: { id: string; lesson?: Translation; topic: Translation; prompt: Translation; hint: Translation; example: string }[];
}

export const roles: Role[] = [
	{
		id: "dev",
		name: ["IT · Développement","IT · Development","IT · Разработка","التقنية · البرمجة"],
		questions: [
			{
				id: "dev-introduction",
				topic: ["Présentation","Introduction","Презентация","التعريف"],
				prompt: ["Parlez-moi d’un projet dont vous êtes fier.","Tell me about a project you are proud of.","Расскажите о проекте, которым гордитесь.","حدّثني عن مشروع تفتخر به."],
				hint: ["Précisez votre contribution et un résultat vérifiable.","Describe your contribution and a measurable outcome.","Объясните свой вклад и приведите проверяемый результат.","وضّح مساهمتك ونتيجة يمكن التحقق منها."],
				example: "J’ai créé un tableau de suivi des bus. J’ai séparé les passages observés des horaires prévus pour que les voyageurs voient quand les données manquent."
			},
			{
				id: "dev-data",
				topic: ["Données","Data","Данные","البيانات"],
				prompt: ["Comment distinguer un bus en retard d’une donnée manquante ?","How do you distinguish a late bus from missing data?","Как отличить опоздание автобуса от пропуска данных?","كيف تميّز بين تأخر الحافلة وغياب البيانات؟"],
				hint: ["Expliquez comment traiter une coupure de vingt minutes.","Explain how a twenty-minute outage affects your statistics.","Поясните, как двадцать минут без данных повлияют на статистику.","اشرح أثر انقطاع البيانات لعشرين دقيقة على الإحصاءات."],
				example: "Je vérifie d’abord si les autres véhicules transmettent encore leur position. Sans observation fiable, je classe le passage comme inconnu et je publie le taux de couverture."
			},
			{
				id: "dev-reliability",
				topic: ["Fiabilité","Reliability","Надёжность","الموثوقية"],
				prompt: ["Que faites-vous si la lecture d’une facture est ambiguë ?","What if a scan gives two possible invoice totals?","Что делать, если при сканировании счёта распознаны две разные суммы?","ماذا تفعل إذا أعطى مسح الفاتورة مبلغين محتملين؟"],
				hint: ["Décrivez la vérification manuelle et les tests.","Explain manual verification and regression tests.","Опишите ручную проверку и тест на повторение ошибки.","اشرح المراجعة اليدوية واختبار عدم تكرار الخطأ."],
				example: "J’affiche la zone du document avec les deux montants possibles. La personne confirme le bon chiffre avant l’enregistrement. Je garde un cas de test anonymisé."
			},
			{
				id: "dev-network",
				topic: ["Réseau","Network","Сеть","الشبكة"],
				prompt: ["Un site ne répond plus. Par où commencez-vous ?","A website stops responding. Where do you start?","Сайт перестал отвечать. С чего начнёте?","توقف موقع عن الاستجابة. من أين تبدأ؟"],
				hint: ["Comparez deux appareils et deux réseaux.","Compare two devices and two networks.","Сравните работу на двух устройствах и в двух сетях.","قارن بين جهازين وشبكتين."],
				example: "Je compare le même site sur deux appareils, puis sur deux réseaux. Si seul un navigateur échoue, je vérifie ses paramètres avant de changer la configuration du réseau."
			},
			{
				id: "dev-design",
				topic: ["Conception","Design","Проектирование","التصميم"],
				prompt: ["Comment éviter de supprimer le mauvais fichier ?","How do you avoid deleting the wrong file?","Как избежать удаления нужного файла?","كيف تتجنب حذف الملف الخطأ؟"],
				hint: ["Comparez les contenus avant de demander confirmation.","Discuss content comparison and confirmation.","Расскажите о сравнении содержимого и подтверждении удаления.","اشرح مقارنة المحتوى وطلب التأكيد قبل الحذف."],
				example: "Je compare le contenu des fichiers puis je propose une mise à la corbeille. Si un fichier a changé depuis la comparaison, j’annule l’opération et je relance la vérification."
			},
			{
				id: "dev-teamwork",
				topic: ["Collaboration","Teamwork","Команда","التعاون"],
				prompt: ["Comment expliquez-vous un désaccord technique ?","How did you handle a technical disagreement?","Как вы разрешили техническое разногласие?","كيف تعاملت مع خلاف تقني؟"],
				hint: ["Donnez un exemple de compromis et son résultat.","Give an example of a compromise and its outcome.","Приведите пример компромисса и его результата.","اذكر مثالاً لحل وسط ونتيجته."],
				example: "Nous hésitions entre livrer immédiatement et ajouter un test. J’ai reproduit le cas en réunion. Nous avons ajouté le test ciblé et livré le reste comme prévu."
			},
		]
	},
	{
		id: "sales",
		name: ["Commerce · Vente","Retail · Sales","Торговля · Продавец","التجارة · المبيعات"],
		questions: [
			{
				id: "sales-needs",
				topic: ["Besoins","Needs","Потребности","الاحتياجات"],
				prompt: ["Comment conseillez-vous un client qui hésite entre deux modèles ?","How would you help a customer choose between two models?","Как поможете покупателю выбрать одну из двух моделей?","كيف تساعد عميلاً متردداً بين طرازين؟"],
				hint: ["Demandez l’usage prévu et le budget, puis comparez un critère clé.","Ask about use and budget, then compare one key feature.","Уточните цель и бюджет, сравните важную для клиента характеристику.","اسأل عن الاستخدام والميزانية ثم قارن ميزة أساسية."],
				example: "Je demande à quelle fréquence le client utilisera le produit et sur quel terrain. Ensuite, je compare les deux modèles sur le critère qui compte pour lui."
			},
			{
				id: "sales-price",
				topic: ["Prix","Price","Цена","السعر"],
				prompt: ["Le client trouve le produit trop cher. Que dites-vous ?","A customer says it costs too much. What do you say?","Клиент говорит, что товар слишком дорогой. Что ответите?","يرى العميل أن السعر مرتفع. ماذا تقول؟"],
				hint: ["Reconnaissez la contrainte et proposez une alternative précise.","Acknowledge the budget and offer a specific alternative.","Учтите бюджет и предложите конкретную замену.","راعِ ميزانية العميل واقترح بديلاً محدداً."],
				example: "Je comprends votre limite. Ce modèle coûte moins cher et convient au même usage occasionnel. Voulez-vous comparer le poids et le confort avant de décider ?"
			},
			{
				id: "sales-stock",
				topic: ["Stock","Stock","Наличие","المخزون"],
				prompt: ["Comment gérez-vous une rupture de stock ?","What would you do if an item sold out?","Что предложите, если товара нет в наличии?","ماذا تقترح إذا نفد المنتج؟"],
				hint: ["Vérifiez les autres magasins avant de promettre une date.","Check nearby stores before promising a date.","Проверьте соседние магазины, прежде чем обещать срок.","تحقق من الفروع القريبة قبل أن تعد بموعد."],
				example: "Je vérifie la référence dans les magasins voisins. Si je ne peux pas confirmer une date, je propose une alternative disponible et je précise la différence."
			},
		]
	},
	{
		id: "hotel",
		name: ["Hôtellerie · Réception","Hotels · Reception","Отели · Администратор","الفنادق · الاستقبال"],
		questions: [
			{
				id: "hotel-booking",
				topic: ["Réservation","Booking","Бронь","الحجز"],
				prompt: ["Une réservation est introuvable. Que faites-vous ?","A booking is missing. What do you do?","Бронь не находится в системе. Как поступите?","لا يظهر الحجز في النظام. ماذا تفعل؟"],
				hint: ["Vérifiez la référence et les dates, puis proposez une solution.","Check the booking reference and dates, then suggest an option.","Сверьте номер брони и даты, предложите решение.","راجع رقم الحجز والتواريخ ثم اقترح حلاً."],
				example: "Je vérifie votre confirmation, les dates et le nom de réservation. Je consulte ensuite les autres canaux de réservation avant de vous proposer une solution."
			},
			{
				id: "hotel-noise",
				topic: ["Bruit","Noise","Шум","الضوضاء"],
				prompt: ["Un client se plaint du bruit à minuit. Comment réagissez-vous ?","A guest reports noise at midnight. How do you respond?","В полночь гость жалуется на шум. Что сделаете?","يشكو نزيل من الضوضاء منتصف الليل. كيف تتصرف؟"],
				hint: ["Écoutez, proposez une action et indiquez quand vous rappellerez.","Listen, offer an action and agree on a follow-up time.","Выслушайте, предложите действие и договоритесь о времени звонка.","استمع واقترح إجراءً وحدد موعداً للمتابعة."],
				example: "Je suis désolé pour le bruit. Je contacte tout de suite l’équipe de nuit et je vous rappelle dans dix minutes pour vérifier si la situation s’est améliorée."
			},
			{
				id: "hotel-handover",
				topic: ["Relève","Handover","Смена","تسليم الوردية"],
				prompt: ["Comment transmettez-vous une demande en attente ?","How do you hand over an open guest request?","Как передадите просьбу гостя следующей смене?","كيف تنقل طلباً معلقاً إلى الوردية التالية؟"],
				hint: ["Indiquez le responsable, le délai et les actions déjà prises.","Name the owner, deadline and steps already taken.","Укажите ответственного, срок и уже выполненные действия.","حدّد المسؤول والمهلة وما أُنجز."],
				example: "Je note la demande dans le journal de relève avec les démarches déjà faites. Je confirme avec ma collègue qui rappellera le client et à quelle heure."
			},
		]
	},
	{
		id: "warehouse",
		name: ["Logistique · Entrepôt","Logistics · Warehouse","Логистика · Кладовщик","اللوجستيات · المخازن"],
		questions: [
			{
				id: "warehouse-receiving",
				topic: ["Réception","Receiving","Приёмка","الاستلام"],
				prompt: ["Vous recevez 18 colis au lieu de 20. Que faites-vous ?","You receive 18 parcels instead of 20. What do you do?","Пришло 18 коробок вместо 20. Что будете делать?","وصلك 18 طرداً بدلاً من 20. ماذا تفعل؟"],
				hint: ["Recomptez, comparez au bon et signalez l’écart.","Recount, check the delivery note and report the discrepancy.","Пересчитайте, сверьтесь с накладной и сообщите о расхождении.","أعد العد وراجع مستند التسليم وأبلغ عن الفرق."],
				example: "Je recompte les colis avec le livreur et je compare les références au bon. Je signale les deux colis manquants et j’enregistre la quantité réellement reçue."
			},
			{
				id: "warehouse-picking",
				topic: ["Préparation","Picking","Сборка","التجهيز"],
				prompt: ["Comment évitez-vous de confondre deux articles similaires ?","How do you avoid mixing up similar items?","Как не перепутать два похожих товара?","كيف تتجنب الخلط بين منتجين متشابهين؟"],
				hint: ["Expliquez le contrôle de la référence et de la quantité.","Describe how you verify the item code and quantity.","Опишите проверку артикула и количества.","اشرح كيف تتحقق من رمز المنتج والكمية."],
				example: "Je lis les derniers chiffres de la référence et je contrôle le conditionnement. Si le code scanné ne correspond pas à la commande, je mets la ligne en attente."
			},
			{
				id: "warehouse-priorities",
				topic: ["Priorités","Priorities","Приоритеты","الأولويات"],
				prompt: ["Deux camions attendent. Quelle commande préparez-vous en premier ?","Two trucks are waiting. Which order do you pick first?","Ждут два грузовика. Какой заказ соберёте первым?","تنتظر شاحنتان. أي طلب تجهز أولاً؟"],
				hint: ["Comparez les heures de départ et confirmez avec le responsable.","Compare departure times and confirm with the supervisor.","Сравните время отправки и согласуйте порядок с руководителем.","قارن أوقات المغادرة وأكّد الترتيب مع المشرف."],
				example: "Je vérifie les créneaux de départ et les commandes déjà prêtes. Je fais confirmer la priorité par le responsable et j’informe les deux chauffeurs."
			},
		]
	},
	{
		id: "restaurant",
		name: ["Restauration · Service","Restaurants · Waiting tables","Рестораны · Официант","المطاعم · خدمة الطاولات"],
		questions: [
			{
				id: "restaurant-welcome",
				topic: ["Accueil","Welcome","Встреча","الاستقبال"],
				prompt: ["Comment accueillez-vous un groupe sans réservation en plein service ?","How do you welcome a walk-in group during a rush?","Как встретите компанию без брони в час пик?","كيف تستقبل مجموعة بلا حجز وقت الذروة؟"],
				hint: ["Vérifiez les places et annoncez une attente réaliste.","Check seats and give a realistic wait time.","Проверьте места и назовите реальное время ожидания.","تحقق من المقاعد وقدّم تقديراً واقعياً للانتظار."],
				example: "Je vérifie les tables qui se libèrent et le nombre de personnes. Je donne une estimation réaliste et je propose de prévenir le groupe dès qu’une table est prête."
			},
			{
				id: "restaurant-order",
				topic: ["Commande","Order","Заказ","الطلب"],
				prompt: ["Vous avez servi le mauvais plat. Que dites-vous au client ?","You served the wrong dish. What do you tell the guest?","Вы принесли другое блюдо. Что скажете гостю?","قدّمت طبقاً خاطئاً. ماذا تقول للضيف؟"],
				hint: ["Excusez-vous, confirmez la commande et prévenez la cuisine.","Apologize, confirm the order and tell the kitchen.","Извинитесь, уточните заказ и предупредите кухню.","اعتذر وأكّد الطلب وأبلغ المطبخ."],
				example: "Je vous prie de m’excuser. Vous aviez commandé le plat du jour, c’est bien cela ? Je préviens la cuisine et je reviens vous indiquer le délai."
			},
			{
				id: "restaurant-bill",
				topic: ["Addition","Bill","Счёт","الحساب"],
				prompt: ["Quatre personnes veulent payer séparément. Comment procédez-vous ?","Four guests want separate bills. How do you handle it?","Четыре гостя хотят заплатить отдельно. Как поступите?","يريد أربعة ضيوف الدفع بشكل منفصل. كيف تتصرف؟"],
				hint: ["Clarifiez le partage des plats communs et vérifiez le total.","Clarify how to split shared dishes and verify the total.","Уточните разделение общих блюд и сверьте итог.","وضّح تقسيم الأطباق المشتركة وتحقق من المجموع."],
				example: "Je demande comment répartir les plats partagés. Avant les paiements, je vérifie que les quatre sous-totaux correspondent à la note initiale."
			},
		]
	},
	{
		id: "hr",
		name: ["RH · Tous métiers", "HR · All roles", "HR · Все профессии", "الموارد البشرية · جميع المهن"],
		questions: [
			{
				id: "hr-pitch",
				topic: ["Présentation", "Introduction", "Знакомство", "التعريف"],
				prompt: ["Présentez-vous en une minute. Que pouvez-vous apporter à notre équipe ?", "Introduce yourself in one minute. What can you bring to our team?", "Расскажите о себе за минуту. Чем вы будете полезны команде?", "عرّف بنفسك في دقيقة. ماذا ستضيف إلى فريقنا؟"],
				hint: ["Reliez une expérience à une mission du poste.", "Connect an experience to a job duty.", "Свяжите свой опыт с одной задачей вакансии.", "اربط تجربة سابقة بإحدى مهام الوظيفة."],
				example: "Je viens du service client. Dans mon dernier poste, je traitais les demandes en français et en anglais. Je peux aider votre équipe à assurer le suivi des dossiers internationaux."
			},
			{
				id: "hr-why",
				topic: ["Motivation", "Motivation", "Мотивация", "الدافع"],
				prompt: ["Qu’est-ce qui vous a donné envie de postuler chez nous ?", "What made you apply here?", "Почему вы откликнулись именно к нам?", "ما الذي دفعك للتقدم إلينا؟"],
				hint: ["Citez un détail vérifié de l’offre puis une expérience pertinente.", "Mention a verified detail from the ad and a relevant experience.", "Назовите конкретную задачу из вакансии и похожий опыт.", "اذكر تفصيلاً من الإعلان وخبرة ذات صلة."],
				example: "Votre annonce parle de former les nouveaux collègues. Dans mon équipe, j’ai créé un guide de prise de poste. Je voudrais poursuivre ce travail tout en restant au contact des clients."
			},
			{
				id: "hr-mistake",
				topic: ["Erreur", "Mistake", "Ошибка", "خطأ"],
				prompt: ["Parlez-moi d’une erreur et de ce que vous avez changé ensuite.", "Tell me about a mistake and what you changed afterwards.", "Расскажите об ошибке и о том, что изменили после неё.", "اذكر خطأ ارتكبته وما الذي غيّرته بعده."],
				hint: ["Distinguez la correction immédiate de la prévention.", "Separate the immediate fix from prevention.", "Разделите исправление и профилактику.", "ميّز بين تصحيح الخطأ ومنع تكراره."],
				example: "J’ai envoyé un ancien planning. J’ai prévenu les collègues concernés et partagé la bonne version. Depuis, je transmets un lien vers un document unique."
			},
			{
				id: "hr-language",
				topic: ["Français au travail", "Working in French", "Французский на работе", "العمل بالفرنسية"],
				prompt: ["Vous ne comprenez pas une consigne en français. Que dites-vous ?", "You do not understand an instruction in French. What do you say?", "Вы не поняли указание на французском. Как переспросите?", "لم تفهم تعليمات بالفرنسية. كيف تطلب توضيحاً؟"],
				hint: ["Reformulez la partie comprise, puis demandez une précision.", "Restate what you understood and ask one precise question.", "Повторите понятную часть и уточните один момент.", "أعد صياغة ما فهمته واطلب توضيح نقطة واحدة."],
				example: "Si j’ai bien compris, je dois envoyer le compte rendu avant midi. Pourriez-vous préciser si je dois aussi joindre le tableau des commandes ?"
			},
			{
				id: "hr-arrival",
				topic: ["Disponibilité", "Availability", "Выход на работу", "التوفر"],
				prompt: ["Quand pourriez-vous commencer et comment préparez-vous votre arrivée en France ?", "When could you start and how are you preparing for your move to France?", "Когда сможете начать работу и как готовитесь к переезду во Францию?", "متى يمكنك البدء وكيف تستعد للانتقال إلى فرنسا؟"],
				hint: ["Séparez dates confirmées et démarches en cours.", "Distinguish confirmed dates from pending arrangements.", "Разделите подтверждённые даты и то, что ещё решается.", "ميّز بين المواعيد المؤكدة والإجراءات الجارية."],
				example: "Je vise un début en septembre. Mon logement reste à confirmer et je préfère vous donner une date ferme après vérification des démarches. Je peux vous faire un point vendredi."
			},
			{
				id: "hr-closing",
				topic: ["Fin d’entretien", "Closing", "Вопросы работодателю", "ختام المقابلة"],
				prompt: ["Qu’aimeriez-vous savoir avant de rejoindre l’équipe ?", "What would you like to know before joining the team?", "Что вы хотите узнать перед выходом в команду?", "ماذا تود أن تعرف قبل الانضمام للفريق؟"],
				hint: ["Posez une question sur les objectifs et une sur l’accompagnement.", "Ask about goals and support.", "Спросите о первых задачах и поддержке.", "اسأل عن الأهداف والدعم."],
				example: "Quel résultat attendez-vous de la personne recrutée au bout de trois mois ? Et avec qui travaillerai-je pour prendre en main les outils de l’équipe ?"
			},
		]
	},
	{
		id: "case-ops",
		name: ["Doctolib · Fiabilité", "Doctolib · Reliability", "Doctolib · Надёжность", "Doctolib · الموثوقية"],
		source: "https://careers.doctolib.fr/jobs/senior-site-reliability-engineer-observability-x-f-m-8c71a613-aff3-485c-9cdd-bee89ed8f396/",
		questions: [
			{
				id: "case-ops-latency",
				topic: ["Latence", "Latency", "Задержка", "زمن الاستجابة"],
				prompt: ["La recherche de créneaux ralentit après une mise en ligne. Que mesurez-vous ?", "Slot search slows after a release. What do you measure?", "После релиза поиск свободного времени замедлился. Что измерите?", "أصبح البحث عن المواعيد بطيئاً بعد التحديث. ماذا تقيس؟"],
				hint: ["Comparez le 95e percentile et les erreurs avant et après.", "Compare p95 and errors before and after.", "Сравните 95-й процентиль и ошибки до и после.", "قارن المئين 95 والأخطاء قبل التحديث وبعده."],
				example: "Je compare le temps de réponse au 95e percentile à volume comparable. Je sépare les recherches réussies des erreurs, puis je consulte une trace lente pour isoler l’étape qui a changé."
			},
			{
				id: "case-ops-alerts",
				topic: ["Alertes", "Alerts", "Оповещения", "التنبيهات"],
				prompt: ["Votre équipe reçoit 80 alertes pour une seule panne. Que changez-vous ?", "One incident generates 80 alerts. What do you change?", "Один сбой вызывает 80 оповещений. Что измените?", "تلقّى الفريق 80 تنبيهاً لعطل واحد. ماذا تغيّر؟"],
				hint: ["Distinguez le symptôme utilisateur des signaux de diagnostic.", "Separate user impact from diagnostic signals.", "Разделите влияние на пользователя и диагностику.", "افصل أثر العطل على المستخدم عن مؤشرات التشخيص."],
				example: "Je regroupe les alertes par incident et je garde une notification urgente pour l’impact utilisateur. Avant de modifier les seuils, je rejoue la chronologie de la panne pour vérifier que le premier signal reste visible."
			},
			{
				id: "case-ops-dark",
				topic: ["Données absentes", "Missing data", "Пропуск данных", "بيانات مفقودة"],
				prompt: ["Le tableau indique zéro erreur mais les réservations chutent. Quelle est votre première hypothèse ?", "The dashboard shows zero errors but bookings drop. What do you check first?", "На графике нет ошибок, но записей стало меньше. Что проверите первым?", "لا تظهر أخطاء لكن الحجوزات تتراجع. ماذا تتحقق منه أولاً؟"],
				hint: ["Vérifiez la fraîcheur des données et une seconde source.", "Check freshness and a second source.", "Проверьте свежесть метрик и второй источник.", "تحقق من حداثة البيانات ومصدر آخر."],
				example: "Je vérifie la date du dernier événement et le nombre total de requêtes. Je compare ensuite le compteur de réservations à un signal indépendant. Zéro erreur sans trafic ne prouve rien."
			},
			{
				id: "case-ops-handoff",
				topic: ["Communication", "Communication", "Коммуникация", "التواصل"],
				prompt: ["Comment expliquez-vous une panne en cours à une équipe non technique ?", "How do you explain an ongoing outage to nontechnical colleagues?", "Как объяснить текущий сбой коллегам без технического опыта?", "كيف تشرح عطلاً مستمراً لزملاء غير تقنيين؟"],
				hint: ["Indiquez le périmètre, les inconnues et le prochain point.", "Give the scope, unknowns and next update.", "Укажите масштаб, неизвестные и время следующего сообщения.", "حدّد النطاق وما لا تعرفه وموعد التحديث."],
				example: "Depuis dix minutes, certains utilisateurs ne voient plus les créneaux disponibles. Nous vérifions si la confirmation des rendez-vous est aussi touchée. Je vous donne des nouvelles dans quinze minutes, même si la cause reste inconnue."
			},
		]
	},
	{
		id: "case-sales",
		name: ["Decathlon · Vente", "Decathlon · Sales", "Decathlon · Продажи", "Decathlon · المبيعات"],
		source: "https://recrutement.decathlon.fr/metier/magasin/conseiller-ere-vente-omnicanal/",
		questions: [
			{
				id: "case-sales-running",
				topic: ["Découverte", "Discovery", "Выяснение запроса", "فهم الطلب"],
				prompt: ["Une personne débute la course avec 60 €. Quelles questions posez-vous ?", "A beginner runner has €60. What do you ask?", "У начинающего бегуна бюджет 60 €. Что спросите?", "لدى عدّاء مبتدئ 60 يورو. ماذا تسأله؟"],
				hint: ["Demandez la fréquence, le terrain et les préférences.", "Ask about frequency, terrain and preferences.", "Уточните частоту, покрытие и предпочтения.", "اسأل عن التكرار والأرضية والتفضيلات."],
				example: "Vous comptez courir combien de fois par semaine ? Plutôt sur route ou sur des chemins ? Je vous propose d’essayer deux modèles dans votre budget et de comparer le confort."
			},
			{
				id: "case-sales-channel",
				topic: ["Commande en ligne", "Online order", "Онлайн-заказ", "طلب إلكتروني"],
				prompt: ["Le site annonce une paire disponible mais le rayon est vide. Que dites-vous ?", "A pair appears online but the shelf is empty. What do you say?", "На сайте пара есть, а на полке нет. Что скажете?", "الحذاء متاح على الموقع لكن الرف فارغ. ماذا تقول؟"],
				hint: ["Distinguez le stock affiché de la disponibilité confirmée.", "Distinguish listed stock from confirmed availability.", "Разделите данные сайта и проверенное наличие.", "ميّز بين المخزون المعروض والتوفر المؤكد."],
				example: "Je vérifie la pointure et la référence en réserve. Si je ne trouve pas la paire, je consulte les autres points de retrait avec vous avant de vous proposer un déplacement."
			},
			{
				id: "case-sales-tradeoff",
				topic: ["Comparaison", "Comparison", "Сравнение", "المقارنة"],
				prompt: ["Un client hésite entre un sac léger et un sac plus grand pour une journée. Comment le conseillez-vous ?", "A customer needs a day pack. How do you compare a light one and a larger one?", "Как помочь выбрать лёгкий или вместительный рюкзак для однодневной прогулки?", "كيف تساعد عميلاً في الاختيار بين حقيبة خفيفة وأخرى أكبر لرحلة يوم واحد؟"],
				hint: ["Faites préciser le contenu puis proposez un essai.", "Ask what they carry and suggest a trial.", "Спросите, что нужно взять, и предложите примерку.", "اسأل عن المحتويات واقترح التجربة."],
				example: "Que transportez-vous habituellement ? Si vous avez une veste et un repas, vérifions ensemble le volume utile. Essayez ensuite les deux sacs chargés pour comparer le confort."
			},
			{
				id: "case-sales-queue",
				topic: ["Affluence", "Busy period", "Наплыв клиентов", "الازدحام"],
				prompt: ["Trois clients attendent pendant votre mise en rayon. Comment vous organisez-vous ?", "Three customers are waiting while you restock. What do you do?", "Трое покупателей ждут, пока вы выкладываете товар. Как поступите?", "ينتظر ثلاثة زبائن أثناء ترتيب الرفوف. كيف تتصرف؟"],
				hint: ["Accueillez chacun et précisez qui prend le relais.", "Acknowledge everyone and arrange support.", "Поприветствуйте каждого и распределите помощь.", "رحّب بالجميع واطلب المساعدة."],
				example: "Je libère le passage et je salue les clients. Je demande à un collègue de prendre le deuxième conseil pendant que j’accompagne la première personne. Je reprends ensuite la mise en rayon."
			},
		]
	},
	{
		id: "case-logistics",
		name: ["Carrefour · Entrepôt", "Carrefour · Warehouse", "Carrefour · Склад", "Carrefour · المستودع"],
		source: "https://recrute.carrefour.fr/domaines/supply-chain/",
		questions: [
			{
				id: "case-logistics-units",
				topic: ["Unités", "Units", "Единицы", "الوحدات"],
				prompt: ["Le bon demande 24 unités et chaque carton en contient six. Que préparez-vous ?", "The order requests 24 items in packs of six. What do you pick?", "Нужно 24 единицы, в коробке шесть. Сколько соберёте?", "الطلب 24 قطعة وكل صندوق يحوي ستاً. كم تجهّز؟"],
				hint: ["Expliquez le calcul et le contrôle de référence.", "Explain the calculation and item check.", "Объясните расчёт и сверку артикула.", "اشرح الحساب والتحقق من الرمز."],
				example: "Je vérifie que la commande indique des pièces et non des cartons. Je prépare quatre cartons de six, puis je contrôle la référence et les 24 unités avant validation."
			},
			{
				id: "case-logistics-slot",
				topic: ["Emplacement", "Location", "Ячейка", "الموقع"],
				prompt: ["La bonne référence se trouve dans une autre allée que prévu. Que faites-vous ?", "You find the right item in a different aisle. What do you do?", "Нужный товар оказался в другом проходе. Что сделаете?", "وجدت المنتج في ممر آخر. ماذا تفعل؟"],
				hint: ["Précisez comment garder une trace de l’écart.", "Explain how you record the discrepancy.", "Объясните, как зафиксируете расхождение.", "اشرح كيف تسجل الفرق."],
				example: "Je compare le code de l’article et l’emplacement indiqué par le terminal. Je signale l’écart au responsable et je fais confirmer le prélèvement pour éviter une erreur de stock."
			},
			{
				id: "case-logistics-damage",
				topic: ["Colis abîmé", "Damaged parcel", "Повреждение", "طرد تالف"],
				prompt: ["Un carton est écrasé avant le départ. Comment gérez-vous la commande ?", "A box is crushed before dispatch. How do you handle the order?", "Перед отправкой обнаружена смятая коробка. Как поступите?", "لاحظت صندوقاً مهشماً قبل الشحن. كيف تتصرف؟"],
				hint: ["Décrivez le signalement et la vérification finale.", "Explain reporting and the final check.", "Расскажите о сообщении и финальной проверке.", "وضّح الإبلاغ والتحقق النهائي."],
				example: "Je mets le carton de côté selon la procédure du site et je signale la référence. Après validation du remplacement, je recompte les colis et je corrige le suivi de la commande."
			},
			{
				id: "case-logistics-rush",
				topic: ["Départ urgent", "Urgent dispatch", "Срочная отправка", "شحنة عاجلة"],
				prompt: ["Le camion part dans dix minutes et deux lignes manquent. Que communiquez-vous ?", "The truck leaves in ten minutes with two order lines missing. What do you report?", "Машина уезжает через десять минут. Не хватает двух позиций. Что сообщите?", "ستغادر الشاحنة خلال عشر دقائق وينقص الطلب صنفان. ماذا تبلغ؟"],
				hint: ["Donnez les références manquantes et une estimation réaliste.", "Name missing items and give a realistic estimate.", "Назовите недостающие позиции и реальный срок.", "حدّد الأصناف الناقصة والوقت المتوقع."],
				example: "Je transmets au quai les deux références et le délai estimé de préparation. Je demande au responsable de confirmer la décision de départ et je laisse les lignes manquantes ouvertes."
			},
		]
	},
	{
		id: "case-front",
		name: ["Accor · Réception", "Accor · Front desk", "Accor · Ресепшен", "Accor · الاستقبال"],
		source: "https://careers.accor.com/global/en/job/fr-receptionniste-h-f-x-in-mercure-le-plessis-robinson-le-plessis-robinson-fr-jid-98560",
		questions: [
			{
				id: "case-front-early",
				topic: ["Arrivée anticipée", "Early arrival", "Ранний заезд", "الوصول المبكر"],
				prompt: ["Il est 10 h et la chambre ne sera prête qu’à 15 h. Que proposez-vous ?", "It is 10 am and the room will be ready at 3 pm. What do you offer?", "Сейчас 10 утра, номер будет готов в 15 часов. Что предложите?", "الساعة العاشرة والغرفة جاهزة عند الثالثة. ماذا تقترح؟"],
				hint: ["Proposez une option disponible sans garantir une arrivée anticipée.", "Offer an available option without promising early access.", "Предложите вариант без обещания раннего заезда.", "اقترح خياراً متاحاً دون ضمان الدخول المبكر."],
				example: "La chambre est prévue pour 15 heures. Je peux vérifier si une autre chambre de même catégorie est prête. Sinon, souhaitez-vous laisser vos bagages à la réception si la consigne est disponible ?"
			},
			{
				id: "case-front-dates",
				topic: ["Changement de dates", "Date change", "Перенос дат", "تعديل المواعيد"],
				prompt: ["Un client veut décaler son séjour d’une nuit. Que vérifiez-vous ?", "A guest wants to shift their stay by one night. What do you check?", "Гость хочет сдвинуть проживание на сутки. Что проверите?", "يريد النزيل تأجيل إقامته ليلة واحدة. ماذا تتحقق منه؟"],
				hint: ["Confirmez les deux dates, le tarif et l’accord du client.", "Confirm both dates, rate and guest approval.", "Сверьте обе даты, тариф и согласие клиента.", "أكّد التاريخين والسعر وموافقة النزيل."],
				example: "Je reformule les nouvelles dates d’arrivée et de départ. Je vérifie la disponibilité et les conditions du tarif, puis je demande votre accord sur le nouveau total avant de modifier la réservation."
			},
			{
				id: "case-front-invoice",
				topic: ["Facture", "Invoice", "Счёт", "الفاتورة"],
				prompt: ["Un petit déjeuner apparaît deux fois sur la facture. Comment réagissez-vous ?", "Breakfast appears twice on the invoice. How do you respond?", "Завтрак дважды попал в счёт. Как поступите?", "الفطور مكرر في الفاتورة. كيف تتصرف؟"],
				hint: ["Vérifiez les dates et le nombre de personnes avant correction.", "Check dates and guest count before correcting.", "Сверьте даты и число гостей до исправления.", "راجع التاريخ وعدد النزلاء قبل التصحيح."],
				example: "Merci de me l’avoir signalé. Je vérifie les dates et le nombre de couverts avec vous. Si la ligne est en double, je fais corriger la facture et je vous présente le nouveau total."
			},
			{
				id: "case-front-full",
				topic: ["Hôtel complet", "Fully booked", "Нет мест", "اكتمال الحجز"],
				prompt: ["Un voyageur sans réservation arrive tard et l’hôtel est complet. Comment l’aidez-vous ?", "A walk-in arrives late and the hotel is full. How do you help?", "Поздно вечером пришёл гость без брони, свободных мест нет. Как поможете?", "وصل مسافر ليلاً بلا حجز والفندق ممتلئ. كيف تساعده؟"],
				hint: ["Proposez une recherche et vérifiez le prix avant le déplacement.", "Offer a search and check the rate before travel.", "Предложите поиск и уточните цену до поездки.", "اقترح البحث وتحقق من السعر قبل الانتقال."],
				example: "Nous sommes complets ce soir. Si vous le souhaitez, je peux appeler un établissement voisin pour vérifier la disponibilité et le tarif. Quel budget souhaitez-vous respecter ?"
			},
		]
	},
	{
		id: "case-dining",
		name: ["Accor · Service en salle", "Accor · Table service", "Accor · Обслуживание в зале", "Accor · خدمة الطاولات"],
		source: "https://careers.accor.com/fr/fr/job/chef-de-rang-le-bar-long-f-h-x-in-le-royal-monceau-raffles-paris-paris-france-jid-121799",
		questions: [
			{
				id: "case-dining-menu",
				topic: ["Suggestion", "Recommendation", "Рекомендация", "اقتراح"],
				prompt: ["Un client veut un plat léger et dispose de 25 minutes. Que proposez-vous ?", "A guest wants a light dish and has 25 minutes. What do you suggest?", "Гость хочет лёгкое блюдо и располагает 25 минутами. Что предложите?", "يريد ضيف طبقاً خفيفاً ولديه 25 دقيقة. ماذا تقترح؟"],
				hint: ["Vérifiez le délai en cuisine et décrivez deux choix.", "Check kitchen timing and describe two choices.", "Сверьте время с кухней и опишите два варианта.", "تحقق من الوقت مع المطبخ وصف خيارين."],
				example: "Je vais vérifier le délai avec la cuisine. Si vous préférez quelque chose de frais, nous avons une salade de saison. Pour un plat chaud, je peux aussi vous proposer la soupe du jour."
			},
			{
				id: "case-dining-missing",
				topic: ["Plat épuisé", "Sold out", "Блюдо закончилось", "نفاد الطبق"],
				prompt: ["La cuisine annonce que le plat commandé est épuisé. Que dites-vous ?", "The kitchen says an ordered dish is sold out. What do you say?", "Заказанное блюдо закончилось. Что скажете гостю?", "نفد الطبق المطلوب. ماذا تقول للضيف؟"],
				hint: ["Expliquez la différence de prix et attendez la confirmation.", "Mention price differences and wait for confirmation.", "Укажите разницу в цене и дождитесь согласия.", "اذكر فرق السعر وانتظر الموافقة."],
				example: "Je suis désolé, le dernier plat vient d’être servi. Le chef propose un autre poisson avec la même garniture, deux euros plus cher. Préférez-vous cette option ou souhaitez-vous revoir la carte ?"
			},
			{
				id: "case-dining-delay",
				topic: ["Retard", "Delay", "Задержка", "تأخير"],
				prompt: ["Une table attend depuis trente minutes. Comment reprenez-vous le dialogue ?", "A table has waited thirty minutes. How do you reopen the conversation?", "Стол ждёт уже полчаса. Как начнёте разговор?", "انتظرت الطاولة نصف ساعة. كيف تبدأ الحوار؟"],
				hint: ["Reconnaissez le délai et donnez un prochain point précis.", "Acknowledge the wait and give a clear update time.", "Признайте задержку и скажите, когда вернётесь.", "اعترف بالتأخير وحدّد موعداً للتحديث."],
				example: "Je vous prie de nous excuser pour cette attente. Je vais vérifier où en est votre commande et je reviens dans deux minutes. Si le délai est trop long, je verrai avec le responsable quelles alternatives sont possibles."
			},
			{
				id: "case-dining-feedback",
				topic: ["Retour client", "Feedback", "Отзыв гостя", "رأي الضيف"],
				prompt: ["Un client vous confie une critique au moment du départ. Comment la transmettez-vous ?", "A guest gives negative feedback when leaving. How do you pass it on?", "Гость высказал замечание на выходе. Как передадите его команде?", "قدّم ضيف ملاحظة سلبية عند المغادرة. كيف تنقلها للفريق؟"],
				hint: ["Distinguez le fait observé, la demande et la suite donnée.", "Separate what happened, the request and your response.", "Разделите факт, просьбу и принятые меры.", "ميّز بين الواقعة والطلب والإجراء."],
				example: "Je remercie le client et je reformule son commentaire pour vérifier ma compréhension. Je transmets au responsable le service concerné, l’heure et la réponse apportée. Au briefing suivant, je propose une mesure concrète."
			},
		]
	},
];

export function lessonsFor(role: Role)
{
	const groups = new Map<string, Role['questions']>();
	for (const item of role.questions)
	{
		const key = item.lesson?.[0] ?? '';
		const group = groups.get(key) ?? [];
		group.push(item);
		groups.set(key, group);
	}
	return Array.from(groups.values(), questions => ({ ...role, questions }));
}
