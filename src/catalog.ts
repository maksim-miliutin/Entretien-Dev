export type Translation = [string, string, string, string];

export interface Role
{
	id: string;
	name: Translation;
	source?: string;
	guide?: string;
	questions: { id: string; lesson?: Translation; theory?: Translation; topic: Translation; prompt: Translation; hint: Translation; example: string }[];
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
			{
				id: "dev-list",
				lesson: ["React Native", "React Native", "React Native", "React Native"],
				topic: ["React Native · 1", "React Native · 1", "React Native · 1", "React Native · 1"],
				prompt: ["Pourquoi une liste de mille lignes saccade-t-elle ?", "Why does a thousand-row list stutter?", "Почему тормозит список из тысячи строк?", "لماذا تتقطع حركة قائمة بألف صف؟"],
				hint: ["Reproduisez le symptôme puis vérifiez sur un appareil.", "Reproduce, then check on a device.", "Воспроизведите проблему и проверьте на устройстве.", "أعد إنتاج المشكلة واختبر على جهاز."],
				example: "Je mesure les rendus en mode production. Je virtualise la liste avec FlatList et je compare la fluidité sur le même téléphone."
			},
			{
				id: "dev-keys",
				lesson: ["React Native", "React Native", "React Native", "React Native"],
				topic: ["React Native · 2", "React Native · 2", "React Native · 2", "React Native · 2"],
				prompt: ["Après un tri, une case cochée change de ligne. Pourquoi ?", "After sorting, a checkmark moves. Why?", "Почему после сортировки отметка переезжает?", "لماذا تنتقل علامة الاختيار بعد الفرز؟"],
				hint: ["Reproduisez le symptôme puis vérifiez sur un appareil.", "Reproduce, then check on a device.", "Воспроизведите проблему и проверьте на устройстве.", "أعد إنتاج المشكلة واختبر على جهاز."],
				example: "Je vérifie si la clé est l’index. Je lie la clé et la sélection à l’identifiant métier puis je répète le tri."
			},
			{
				id: "dev-keyboard",
				lesson: ["React Native", "React Native", "React Native", "React Native"],
				topic: ["React Native · 3", "React Native · 3", "React Native · 3", "React Native · 3"],
				prompt: ["Le clavier masque le bouton sur iOS. Votre approche ?", "The keyboard hides the iOS button. What now?", "Клавиатура скрыла кнопку на iOS. Что делать?", "لوحة المفاتيح تخفي الزر على iOS. ما الحل؟"],
				hint: ["Reproduisez le symptôme puis vérifiez sur un appareil.", "Reproduce, then check on a device.", "Воспроизведите проблему и проверьте на устройстве.", "أعد إنتاج المشكلة واختبر على جهاز."],
				example: "Je teste le dernier champ avec une grande police. J’ajuste les marges du défilement au clavier et je vérifie leur retrait à la fermeture."
			},
			{
				id: "dev-offline",
				lesson: ["React Native", "React Native", "React Native", "React Native"],
				topic: ["React Native · 4", "React Native · 4", "React Native · 4", "React Native · 4"],
				prompt: ["Comment conserver un brouillon hors ligne ?", "How would you keep a draft offline?", "Как сохранить черновик без сети?", "كيف تحفظ مسودة دون اتصال؟"],
				hint: ["Reproduisez le symptôme puis vérifiez sur un appareil.", "Reproduce, then check on a device.", "Воспроизведите проблему и проверьте на устройстве.", "أعد إنتاج المشكلة واختبر على جهاز."],
				example: "Je garde une copie locale versionnée et un indicateur de synchronisation. Au retour du réseau, je vérifie les conflits avant de remplacer la version distante."
			},
			{
				id: "dev-background",
				lesson: ["React Native", "React Native", "React Native", "React Native"],
				topic: ["React Native · 5", "React Native · 5", "React Native · 5", "React Native · 5"],
				prompt: ["Un compte à rebours se fige en arrière-plan. Comment le corriger ?", "A countdown freezes in the background. How do you fix it?", "Таймер замирает в фоне. Как исправите?", "يتوقف المؤقت في الخلفية. كيف تصلحه؟"],
				hint: ["Reproduisez le symptôme puis vérifiez sur un appareil.", "Reproduce, then check on a device.", "Воспроизведите проблему и проверьте на устройстве.", "أعد إنتاج المشكلة واختبر على جهاز."],
				example: "Je conserve l’heure de fin plutôt que le nombre de cycles. Au réveil, je recalcule le temps restant sans descendre sous zéro."
			},
			{
				id: "dev-access",
				lesson: ["React Native", "React Native", "React Native", "React Native"],
				topic: ["React Native · 6", "React Native · 6", "React Native · 6", "React Native · 6"],
				prompt: ["Comment testeriez-vous un formulaire sans le regarder ?", "How would you test a form without looking?", "Как проверить форму без зрительного контроля?", "كيف تختبر نموذجاً دون النظر إليه؟"],
				hint: ["Reproduisez le symptôme puis vérifiez sur un appareil.", "Reproduce, then check on a device.", "Воспроизведите проблему и проверьте на устройстве.", "أعد إنتاج المشكلة واختبر على جهاز."],
				example: "J’active un lecteur d’écran et je remplis la fiche. Je contrôle l’ordre de lecture, les libellés, puis l’annonce de chaque erreur."
			},
			{
				id: "dev-retry",
				lesson: ["API et HTTP", "HTTP APIs", "API и HTTP", "واجهات HTTP"],
				topic: ["API et HTTP · 1", "HTTP APIs · 1", "API и HTTP · 1", "واجهات HTTP · 1"],
				prompt: ["Une commande est envoyée deux fois. Comment éviter le doublon ?", "An order is submitted twice. How do you prevent duplicates?", "Как избежать дубля при повторе заказа?", "كيف تمنع تكرار طلب أرسل مرتين؟"],
				hint: ["Précisez le contrat attendu et un cas limite.", "Give the contract and an edge case.", "Опишите контракт и граничный случай.", "حدّد السلوك المتوقع وحالة حدية."],
				example: "Je donne une clé à la tentative logique et j’impose son unicité côté serveur. Un nouvel envoi identique retrouve la même commande."
			},
			{
				id: "dev-pages",
				lesson: ["API et HTTP", "HTTP APIs", "API и HTTP", "واجهات HTTP"],
				topic: ["API et HTTP · 2", "HTTP APIs · 2", "API и HTTP · 2", "واجهات HTTP · 2"],
				prompt: ["Comment paginer un flux qui reçoit de nouveaux articles ?", "How do you paginate a live feed?", "Как разбить на страницы постоянно растущую ленту?", "كيف تقسّم موجزاً يتجدد باستمرار؟"],
				hint: ["Précisez le contrat attendu et un cas limite.", "Give the contract and an edge case.", "Опишите контракт и граничный случай.", "حدّد السلوك المتوقع وحالة حدية."],
				example: "Je trie par date et identifiant puis je reprends après ce couple. Je teste deux articles de même date et une insertion en tête."
			},
			{
				id: "dev-cache",
				lesson: ["API et HTTP", "HTTP APIs", "API и HTTP", "واجهات HTTP"],
				topic: ["API et HTTP · 3", "HTTP APIs · 3", "API и HTTP · 3", "واجهات HTTP · 3"],
				prompt: ["Un profil reste périmé après édition. Où cherchez-vous ?", "A profile stays stale after editing. Where do you look?", "Почему профиль не обновился после правки?", "لماذا تبقى بيانات الملف قديمة بعد التعديل؟"],
				hint: ["Précisez le contrat attendu et un cas limite.", "Give the contract and an edge case.", "Опишите контракт и граничный случай.", "حدّد السلوك المتوقع وحالة حدية."],
				example: "Je compare la réponse du serveur avec les données affichées. Si le serveur est à jour, j’invalide la clé du profil et les vues qui le résument."
			},
			{
				id: "dev-evolution",
				lesson: ["API et HTTP", "HTTP APIs", "API и HTTP", "واجهات HTTP"],
				topic: ["API et HTTP · 4", "HTTP APIs · 4", "API и HTTP · 4", "واجهات HTTP · 4"],
				prompt: ["Comment renommer un champ sans casser les anciennes applications ?", "How do you rename a field without breaking older apps?", "Как переименовать поле, сохранив старые клиенты?", "كيف تغيّر اسم حقل مع دعم الإصدارات القديمة؟"],
				hint: ["Précisez le contrat attendu et un cas limite.", "Give the contract and an edge case.", "Опишите контракт и граничный случай.", "حدّد السلوك المتوقع وحالة حدية."],
				example: "Je publie le nouveau champ à côté de l’ancien. Je mesure l’utilisation de l’ancienne version avant de fixer une date de retrait."
			},
			{
				id: "dev-query",
				lesson: ["PostgreSQL", "PostgreSQL", "PostgreSQL", "PostgreSQL"],
				topic: ["PostgreSQL · 1", "PostgreSQL · 1", "PostgreSQL · 1", "PostgreSQL · 1"],
				prompt: ["Une recherche par ville prend trois secondes. Par où commencer ?", "A city search takes three seconds. Where do you start?", "Поиск по городу занимает три секунды. С чего начнёте?", "البحث بالمدينة يستغرق ثلاث ثوان. من أين تبدأ؟"],
				hint: ["Décrivez les données et le contrôle après modification.", "Describe the data and how you verify the change.", "Опишите данные и проверку результата.", "صف البيانات وكيف تتحقق من النتيجة."],
				example: "Je consulte le plan sur des données représentatives. Je compare les lignes lues et renvoyées avant de tester un index adapté au filtre."
			},
			{
				id: "dev-race",
				lesson: ["PostgreSQL", "PostgreSQL", "PostgreSQL", "PostgreSQL"],
				topic: ["PostgreSQL · 2", "PostgreSQL · 2", "PostgreSQL · 2", "PostgreSQL · 2"],
				prompt: ["Deux clients réservent la dernière place. Que garantit la base ?", "Two people book the last seat. What should the database guarantee?", "Двое бронируют последнее место. Как защититься от двойной брони?", "شخصان يحجزان آخر مقعد. كيف تمنع الازدواج؟"],
				hint: ["Décrivez les données et le contrôle après modification.", "Describe the data and how you verify the change.", "Опишите данные и проверку результата.", "صف البيانات وكيف تتحقق من النتيجة."],
				example: "Je rends unique le couple séance et siège pour les réservations actives. Je simule deux écritures concurrentes et je vérifie qu’une seule aboutit."
			},
			{
				id: "dev-join",
				lesson: ["PostgreSQL", "PostgreSQL", "PostgreSQL", "PostgreSQL"],
				topic: ["PostgreSQL · 3", "PostgreSQL · 3", "PostgreSQL · 3", "PostgreSQL · 3"],
				prompt: ["Pourquoi un total double après une jointure ?", "Why does a total double after a join?", "Почему сумма удвоилась после JOIN?", "لماذا تضاعف المجموع بعد الربط؟"],
				hint: ["Décrivez les données et le contrôle après modification.", "Describe the data and how you verify the change.", "Опишите данные и проверку результата.", "صف البيانات وكيف تتحقق من النتيجة."],
				example: "Je contrôle la cardinalité. Si une facture rejoint deux paiements, je regroupe les paiements par facture avant de calculer le total."
			},
			{
				id: "dev-null",
				lesson: ["PostgreSQL", "PostgreSQL", "PostgreSQL", "PostgreSQL"],
				topic: ["PostgreSQL · 4", "PostgreSQL · 4", "PostgreSQL · 4", "PostgreSQL · 4"],
				prompt: ["Comment distinguer un montant inconnu d’un montant nul ?", "How do you distinguish an unknown amount from zero?", "Как отличить неизвестную сумму от нулевой?", "كيف تميّز مبلغاً مجهولاً عن الصفر؟"],
				hint: ["Décrivez les données et le contrôle après modification.", "Describe the data and how you verify the change.", "Опишите данные и проверку результата.", "صف البيانات وكيف تتحقق من النتيجة."],
				example: "Je réserve NULL aux montants inconnus. Le rapport affiche séparément le total connu et le nombre de valeurs absentes."
			},
			{
				id: "dev-schema",
				lesson: ["PostgreSQL", "PostgreSQL", "PostgreSQL", "PostgreSQL"],
				topic: ["PostgreSQL · 5", "PostgreSQL · 5", "PostgreSQL · 5", "PostgreSQL · 5"],
				prompt: ["Comment ajouter une colonne obligatoire à une grande table ?", "How do you add a required column to a large table?", "Как добавить обязательную колонку в большую таблицу?", "كيف تضيف عموداً إلزامياً إلى جدول كبير؟"],
				hint: ["Décrivez les données et le contrôle après modification.", "Describe the data and how you verify the change.", "Опишите данные и проверку результата.", "صف البيانات وكيف تتحقق من النتيجة."],
				example: "Je crée une colonne facultative et j’adapte les écritures. Je complète les anciennes lignes par lots, contrôle les valeurs manquantes puis active la contrainte."
			},
			{
				id: "dev-time",
				lesson: ["PostgreSQL", "PostgreSQL", "PostgreSQL", "PostgreSQL"],
				topic: ["PostgreSQL · 6", "PostgreSQL · 6", "PostgreSQL · 6", "PostgreSQL · 6"],
				prompt: ["Un rendez-vous change d’heure selon le téléphone. Que vérifiez-vous ?", "An appointment shifts across phones. What do you check?", "Время встречи отличается на телефонах. Что проверите?", "يختلف وقت الموعد بين هاتفين. ماذا تفحص؟"],
				hint: ["Décrivez les données et le contrôle après modification.", "Describe the data and how you verify the change.", "Опишите данные и проверку результата.", "صف البيانات وكيف تتحقق من النتيجة."],
				example: "Je compare l’instant stocké, le fuseau du lieu et celui utilisé pour l’affichage. Je teste aussi une date proche du changement d’heure."
			},
			{
				id: "dev-cancel",
				lesson: ["Go et concurrence", "Go concurrency", "Конкурентность в Go", "التزامن في Go"],
				topic: ["Go et concurrence · 1", "Go concurrency · 1", "Конкурентность в Go · 1", "التزامن في Go · 1"],
				prompt: ["Comment arrêter une requête Go devenue inutile ?", "How do you stop an obsolete Go request?", "Как отменить ненужный запрос в Go?", "كيف تلغي طلباً غير ضروري في Go؟"],
				hint: ["Nommez la ressource et sa condition de libération.", "Name the resource and its release condition.", "Назовите ресурс и условие освобождения.", "اذكر المورد ومتى يتم تحريره."],
				example: "Je propage le contexte jusqu’au client HTTP et à la base. Je vérifie que l’annulation du parent interrompt aussi les opérations en attente."
			},
			{
				id: "dev-pool",
				lesson: ["Go et concurrence", "Go concurrency", "Конкурентность в Go", "التزامن في Go"],
				topic: ["Go et concurrence · 2", "Go concurrency · 2", "Конкурентность в Go · 2", "التزامن في Go · 2"],
				prompt: ["Dix mille tâches arrivent ensemble. Comment limiter la charge ?", "Ten thousand jobs arrive at once. How do you limit load?", "Как ограничить нагрузку от 10 тысяч задач?", "كيف تحدّ من حمل عشرة آلاف مهمة؟"],
				hint: ["Nommez la ressource et sa condition de libération.", "Name the resource and its release condition.", "Назовите ресурс и условие освобождения.", "اذكر المورد ومتى يتم تحريره."],
				example: "Je borne le nombre de travailleurs et la file. Je mesure le temps d’attente et je définis le comportement quand la file est pleine."
			},
			{
				id: "dev-channel",
				lesson: ["Go et concurrence", "Go concurrency", "Конкурентность в Go", "التزامن في Go"],
				topic: ["Go et concurrence · 3", "Go concurrency · 3", "Конкурентность в Go · 3", "التزامن في Go · 3"],
				prompt: ["Qui ferme un canal alimenté par plusieurs producteurs ?", "Who closes a channel with multiple producers?", "Кто закрывает канал с несколькими отправителями?", "من يغلق قناة يكتب فيها عدة منتجين؟"],
				hint: ["Nommez la ressource et sa condition de libération.", "Name the resource and its release condition.", "Назовите ресурс и условие освобождения.", "اذكر المورد ومتى يتم تحريره."],
				example: "Un coordinateur attend la fin de tous les producteurs avant de fermer le canal. Aucun producteur ne ferme seul le canal partagé."
			},
			{
				id: "dev-shared",
				lesson: ["Go et concurrence", "Go concurrency", "Конкурентность в Go", "التزامن في Go"],
				topic: ["Go et concurrence · 4", "Go concurrency · 4", "Конкурентность в Go · 4", "التزامن في Go · 4"],
				prompt: ["Deux goroutines modifient une même map. Que proposez-vous ?", "Two goroutines update one map. What do you suggest?", "Две горутины меняют общую map. Ваш подход?", "تعدّل مهمتان خريطة مشتركة في Go. ماذا تقترح؟"],
				hint: ["Nommez la ressource et sa condition de libération.", "Name the resource and its release condition.", "Назовите ресурс и условие освобождения.", "اذكر المورد ومتى يتم تحريره."],
				example: "Je protège les lectures et écritures avec le même verrou. Je lance ensuite les tests concurrents avec le détecteur de courses de Go."
			},
			{
				id: "dev-flaky",
				lesson: ["Tests et livraison", "Testing and delivery", "Тесты и выпуск", "الاختبارات والإصدار"],
				topic: ["Tests et livraison · 1", "Testing and delivery · 1", "Тесты и выпуск · 1", "الاختبارات والإصدار · 1"],
				prompt: ["Un test échoue une fois sur vingt. Que faites-vous ?", "A test fails once in twenty runs. What do you do?", "Тест падает раз в 20 запусков. Что делать?", "يفشل اختبار مرة كل عشرين محاولة. ماذا تفعل؟"],
				hint: ["Donnez une preuve reproductible et un critère de réussite.", "Give reproducible evidence and a success criterion.", "Укажите способ воспроизведения и критерий успеха.", "اذكر طريقة التكرار ومعيار النجاح."],
				example: "Je conserve la graine et l’ordre des tests. J’isole les dépendances à l’horloge et aux données partagées avant de répéter le scénario."
			},
			{
				id: "dev-boundary",
				lesson: ["Tests et livraison", "Testing and delivery", "Тесты и выпуск", "الاختبارات والإصدار"],
				topic: ["Tests et livraison · 2", "Testing and delivery · 2", "Тесты и выпуск · 2", "الاختبارات والإصدار · 2"],
				prompt: ["Comment tester une remise à partir de 50 € ?", "How would you test a discount starting at €50?", "Как проверить скидку от 50 €?", "كيف تختبر خصماً يبدأ من 50 يورو؟"],
				hint: ["Donnez une preuve reproductible et un critère de réussite.", "Give reproducible evidence and a success criterion.", "Укажите способ воспроизведения и критерий успеха.", "اذكر طريقة التكرار ومعيار النجاح."],
				example: "Je vérifie 49,99 €, 50 € et 50,01 €. Je précise si les frais de livraison entrent dans le seuil et je calcule en centimes."
			},
			{
				id: "dev-rollback",
				lesson: ["Tests et livraison", "Testing and delivery", "Тесты и выпуск", "الاختبارات والإصدار"],
				topic: ["Tests et livraison · 3", "Testing and delivery · 3", "Тесты и выпуск · 3", "الاختبارات والإصدار · 3"],
				prompt: ["Quand interrompre un déploiement progressif ?", "When would you stop a staged rollout?", "Когда остановить поэтапный релиз?", "متى توقف إصداراً تدريجياً؟"],
				hint: ["Donnez une preuve reproductible et un critère de réussite.", "Give reproducible evidence and a success criterion.", "Укажите способ воспроизведения и критерий успеха.", "اذكر طريقة التكرار ومعيار النجاح."],
				example: "Je compare les erreurs du nouveau groupe au groupe témoin. Si le seuil convenu est dépassé, je suspends la diffusion et je contrôle le retour à la normale."
			},
			{
				id: "dev-mock",
				lesson: ["Tests et livraison", "Testing and delivery", "Тесты и выпуск", "الاختبارات والإصدار"],
				topic: ["Tests et livraison · 4", "Testing and delivery · 4", "Тесты и выпуск · 4", "الاختبارات والإصدار · 4"],
				prompt: ["Quand remplacer un service externe par un faux ?", "When would you fake an external service?", "Когда использовать имитацию внешнего сервиса?", "متى تستبدل خدمة خارجية بمحاكاة؟"],
				hint: ["Donnez une preuve reproductible et un critère de réussite.", "Give reproducible evidence and a success criterion.", "Укажите способ воспроизведения и критерий успеха.", "اذكر طريقة التكرار ومعيار النجاح."],
				example: "Je simule les délais et les erreurs rares en tests locaux. Un test de contrat séparé vérifie que le format simulé correspond encore au service."
			},
			{
				id: "dev-review",
				lesson: ["Tests et livraison", "Testing and delivery", "Тесты и выпуск", "الاختبارات والإصدار"],
				topic: ["Tests et livraison · 5", "Testing and delivery · 5", "Тесты и выпуск · 5", "الاختبارات والإصدار · 5"],
				prompt: ["Une revue bloque votre livraison. Comment avancez-vous ?", "A review blocks release. How do you proceed?", "Ревью блокирует выпуск. Как поступите?", "تؤخر المراجعة الإصدار. كيف تتقدم؟"],
				hint: ["Donnez une preuve reproductible et un critère de réussite.", "Give reproducible evidence and a success criterion.", "Укажите способ воспроизведения и критерий успеха.", "اذكر طريقة التكرار ومعيار النجاح."],
				example: "Je distingue les problèmes de comportement des préférences de style. Je propose un test pour trancher le premier point et une règle de formatage pour le second."
			},
			{
				id: "dev-metric",
				lesson: ["Tests et livraison", "Testing and delivery", "Тесты и выпуск", "الاختبارات والإصدار"],
				topic: ["Tests et livraison · 6", "Testing and delivery · 6", "Тесты и выпуск · 6", "الاختبارات والإصدار · 6"],
				prompt: ["Comment prouver qu’un écran est plus rapide ?", "How do you prove a screen is faster?", "Как доказать, что экран ускорился?", "كيف تثبت أن الشاشة أصبحت أسرع؟"],
				hint: ["Donnez une preuve reproductible et un critère de réussite.", "Give reproducible evidence and a success criterion.", "Укажите способ воспроизведения и критерий успеха.", "اذكر طريقة التكرار ومعيار النجاح."],
				example: "Je mesure le délai jusqu’à la première interaction possible. Je compare les mêmes appareils et réseaux en séparant les démarrages à froid des suivants."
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
			{
				id: "sales-gift",
				lesson: ["Découverte client", "Customer needs", "Запрос клиента", "احتياجات العميل"],
				topic: ["Découverte client · 1", "Customer needs · 1", "Запрос клиента · 1", "احتياجات العميل · 1"],
				prompt: ["Un cadeau sans taille connue, que proposez-vous ?", "A gift with no known size. What do you suggest?", "Как выбрать подарок без размера?", "كيف تختار هدية دون معرفة المقاس؟"],
				hint: ["Posez une question ouverte puis reformulez.", "Ask an open question and paraphrase.", "Задайте открытый вопрос и перефразируйте ответ.", "اطرح سؤالاً مفتوحاً ثم أعد الصياغة."],
				example: "Je demande ce que la personne aime faire. Je privilégie un accessoire sans taille et je vérifie les possibilités d’échange."
			},
			{
				id: "sales-quiet",
				lesson: ["Découverte client", "Customer needs", "Запрос клиента", "احتياجات العميل"],
				topic: ["Découverte client · 2", "Customer needs · 2", "Запрос клиента · 2", "احتياجات العميل · 2"],
				prompt: ["Le client dit « je regarde ». Que répondez-vous ?", "A shopper says “just looking”. What do you say?", "Что ответите на «я просто смотрю»?", "ماذا تقول لمن يتفرج فقط؟"],
				hint: ["Posez une question ouverte puis reformulez.", "Ask an open question and paraphrase.", "Задайте открытый вопрос и перефразируйте ответ.", "اطرح سؤالاً مفتوحاً ثم أعد الصياغة."],
				example: "Bien sûr, prenez votre temps. Les nouveautés sont à gauche et je suis près de la caisse si vous avez une question."
			},
			{
				id: "sales-unknown",
				lesson: ["Découverte client", "Customer needs", "Запрос клиента", "احتياجات العميل"],
				topic: ["Découverte client · 3", "Customer needs · 3", "Запрос клиента · 3", "احتياجات العميل · 3"],
				prompt: ["Vous ignorez une caractéristique. Comment réagissez-vous ?", "You do not know a specification. What now?", "Что делать, если не знаете характеристику?", "ماذا تفعل إن لم تعرف إحدى المواصفات؟"],
				hint: ["Posez une question ouverte puis reformulez.", "Ask an open question and paraphrase.", "Задайте открытый вопрос и перефразируйте ответ.", "اطرح سؤالاً مفتوحاً ثم أعد الصياغة."],
				example: "Je préfère vérifier la fiche du fabricant avec vous plutôt que de vous donner une information incertaine."
			},
			{
				id: "sales-two",
				lesson: ["Découverte client", "Customer needs", "Запрос клиента", "احتياجات العميل"],
				topic: ["Découverte client · 4", "Customer needs · 4", "Запрос клиента · 4", "احتياجات العميل · 4"],
				prompt: ["Deux personnes choisissent ensemble mais ne sont pas d’accord. Comment aider ?", "Two shoppers disagree. How do you help?", "Как помочь двум покупателям, которые спорят о выборе?", "كيف تساعد مشتريين مختلفين في الرأي؟"],
				hint: ["Posez une question ouverte puis reformulez.", "Ask an open question and paraphrase.", "Задайте открытый вопрос и перефразируйте ответ.", "اطرح سؤالاً مفتوحاً ثم أعد الصياغة."],
				example: "Je demande à chacun son critère indispensable. Je cherche un modèle qui respecte les deux, puis je montre le compromis restant."
			},
			{
				id: "sales-discount",
				lesson: ["Négociation", "Negotiation", "Переговоры", "التفاوض"],
				topic: ["Négociation · 1", "Negotiation · 1", "Переговоры · 1", "التفاوض · 1"],
				prompt: ["Un client demande 20 % de remise. Que répondez-vous ?", "A shopper wants 20% off. What do you say?", "Покупатель просит скидку 20%. Что ответите?", "طلب عميل خصماً بنسبة 20٪. ماذا تقول؟"],
				hint: ["Donnez une formulation exacte et une alternative.", "Give exact wording and an alternative.", "Приведите реплику и предложите альтернативу.", "قدّم عبارة دقيقة وبديلاً."],
				example: "Je ne peux pas accorder cette remise moi-même. Je peux vérifier les offres en cours ou vous montrer une gamme moins chère."
			},
			{
				id: "sales-competitor",
				lesson: ["Négociation", "Negotiation", "Переговоры", "التفاوض"],
				topic: ["Négociation · 2", "Negotiation · 2", "Переговоры · 2", "التفاوض · 2"],
				prompt: ["Le concurrent est moins cher. Que comparez-vous ?", "A competitor costs less. What do you compare?", "Как сравнить более дешёвое предложение конкурента?", "كيف تقارن عرضاً أرخص لدى منافس؟"],
				hint: ["Donnez une formulation exacte et une alternative.", "Give exact wording and an alternative.", "Приведите реплику и предложите альтернативу.", "قدّم عبارة دقيقة وبديلاً."],
				example: "Je vérifie la référence exacte, les accessoires inclus et les frais de livraison. J’explique ensuite les différences sans dénigrer l’autre magasin."
			},
			{
				id: "sales-bundle",
				lesson: ["Négociation", "Negotiation", "Переговоры", "التفاوض"],
				topic: ["Négociation · 3", "Negotiation · 3", "Переговоры · 3", "التفاوض · 3"],
				prompt: ["Comment proposer un accessoire sans insister ?", "How do you suggest an accessory without pressure?", "Как ненавязчиво предложить аксессуар?", "كيف تقترح ملحقاً دون ضغط؟"],
				hint: ["Donnez une formulation exacte et une alternative.", "Give exact wording and an alternative.", "Приведите реплику и предложите альтернативу.", "قدّم عبارة دقيقة وبديلاً."],
				example: "Avez-vous déjà un câble compatible ? Si oui, celui que vous possédez suffira. Sinon, je peux vous montrer les modèles adaptés."
			},
			{
				id: "sales-expiry",
				lesson: ["Négociation", "Negotiation", "Переговоры", "التفاوض"],
				topic: ["Négociation · 4", "Negotiation · 4", "Переговоры · 4", "التفاوض · 4"],
				prompt: ["La promotion vient de finir. Comment l’expliquer ?", "A promotion just ended. How do you explain it?", "Как объяснить окончание акции?", "كيف تشرح انتهاء العرض؟"],
				hint: ["Donnez une formulation exacte et une alternative.", "Give exact wording and an alternative.", "Приведите реплику и предложите альтернативу.", "قدّم عبارة دقيقة وبديلاً."],
				example: "Je vous montre les dates affichées. Si une ancienne étiquette est encore visible, je la signale immédiatement et je demande une vérification du prix."
			},
			{
				id: "sales-return",
				lesson: ["Après-vente", "After-sales", "После покупки", "بعد البيع"],
				topic: ["Après-vente · 1", "After-sales · 1", "После покупки · 1", "بعد البيع · 1"],
				prompt: ["Le produit ne convient pas. Quelle première question posez-vous ?", "The item is unsuitable. What do you ask first?", "Товар не подошёл. Что уточните первым?", "المنتج غير مناسب. ماذا تسأل أولاً؟"],
				hint: ["Recueillez les faits avant de proposer la suite.", "Gather facts before offering next steps.", "Сначала уточните факты, затем предложите решение.", "اجمع الوقائع قبل اقتراح الحل."],
				example: "Qu’est-ce qui ne correspond pas à votre usage ? Je vérifie ensuite les conditions applicables avant de proposer un échange."
			},
			{
				id: "sales-receipt",
				lesson: ["Après-vente", "After-sales", "После покупки", "بعد البيع"],
				topic: ["Après-vente · 2", "After-sales · 2", "После покупки · 2", "بعد البيع · 2"],
				prompt: ["Le client a perdu son ticket. Comment aidez-vous ?", "How do you help someone who lost a receipt?", "Как помочь клиенту, потерявшему чек?", "كيف تساعد من فقد الإيصال؟"],
				hint: ["Recueillez les faits avant de proposer la suite.", "Gather facts before offering next steps.", "Сначала уточните факты, затем предложите решение.", "اجمع الوقائع قبل اقتراح الحل."],
				example: "Je demande la date et le canal d’achat. Je vérifie avec le client si une confirmation électronique est disponible."
			},
			{
				id: "sales-delay",
				lesson: ["Après-vente", "After-sales", "После покупки", "بعد البيع"],
				topic: ["Après-vente · 3", "After-sales · 3", "После покупки · 3", "بعد البيع · 3"],
				prompt: ["Un colis promis hier manque. Quelle suite proposez-vous ?", "A parcel due yesterday is missing. What next?", "Вчерашняя посылка не пришла. Что предложите?", "لم يصل طرد الأمس. ما الخطوة التالية؟"],
				hint: ["Recueillez les faits avant de proposer la suite.", "Gather facts before offering next steps.", "Сначала уточните факты, затем предложите решение.", "اجمع الوقائع قبل اقتراح الحل."],
				example: "Je consulte le dernier événement de suivi et j’ouvre une demande si nécessaire. Je donne au client une heure de rappel."
			},
			{
				id: "sales-wrong",
				lesson: ["Après-vente", "After-sales", "После покупки", "بعد البيع"],
				topic: ["Après-vente · 4", "After-sales · 4", "После покупки · 4", "بعد البيع · 4"],
				prompt: ["La commande reçue est incorrecte. Que documentez-vous ?", "A wrong order arrived. What do you record?", "Получен неверный заказ. Что зафиксируете?", "وصل طلب خاطئ. ماذا تسجّل؟"],
				hint: ["Recueillez les faits avant de proposer la suite.", "Gather facts before offering next steps.", "Сначала уточните факты, затем предложите решение.", "اجمع الوقائع قبل اقتراح الحل."],
				example: "Je relève la référence commandée et celle reçue. Je joins ces éléments au dossier pour éviter au client de répéter son histoire."
			},
			{
				id: "sales-loyalty",
				lesson: ["Après-vente", "After-sales", "После покупки", "بعد البيع"],
				topic: ["Après-vente · 5", "After-sales · 5", "После покупки · 5", "بعد البيع · 5"],
				prompt: ["Comment rétablir la confiance après deux réclamations ?", "How do you rebuild trust after two complaints?", "Как вернуть доверие после двух жалоб?", "كيف تستعيد الثقة بعد شكويين؟"],
				hint: ["Recueillez les faits avant de proposer la suite.", "Gather facts before offering next steps.", "Сначала уточните факты, затем предложите решение.", "اجمع الوقائع قبل اقتراح الحل."],
				example: "Je relis les deux dossiers, je reconnais ce qui reste sans réponse et je deviens le point de contact jusqu’au prochain bilan."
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
			{
				id: "hotel-arrival",
				lesson: ["Avant le séjour", "Before arrival", "До приезда", "قبل الوصول"],
				topic: ["Avant le séjour · 1", "Before arrival · 1", "До приезда · 1", "قبل الوصول · 1"],
				prompt: ["Le train arrive après minuit. Que confirmez-vous ?", "The train arrives after midnight. What do you confirm?", "Поезд прибывает после полуночи. Что уточните?", "يصل القطار بعد منتصف الليل. ماذا تؤكد؟"],
				hint: ["Confirmez les détails par écrit.", "Confirm details in writing.", "Подтвердите детали письменно.", "أكّد التفاصيل كتابة."],
				example: "Je vérifie la date de la nuit réservée et les modalités d’arrivée tardive. Je transmets les indications au voyageur et à l’équipe de nuit."
			},
			{
				id: "hotel-group",
				lesson: ["Avant le séjour", "Before arrival", "До приезда", "قبل الوصول"],
				topic: ["Avant le séjour · 2", "Before arrival · 2", "До приезда · 2", "قبل الوصول · 2"],
				prompt: ["Un groupe de quinze personnes arrive ensemble. Comment préparer les clés ?", "Fifteen guests arrive together. How do you prepare keys?", "Как подготовить ключи для группы из 15 человек?", "كيف تحضّر المفاتيح لمجموعة من 15 شخصاً؟"],
				hint: ["Confirmez les détails par écrit.", "Confirm details in writing.", "Подтвердите детали письменно.", "أكّد التفاصيل كتابة."],
				example: "Je rapproche la liste des chambres de la réservation et je prépare les pochettes. Je garde la remise individuelle après les vérifications prévues."
			},
			{
				id: "hotel-access",
				lesson: ["Avant le séjour", "Before arrival", "До приезда", "قبل الوصول"],
				topic: ["Avant le séjour · 3", "Before arrival · 3", "До приезда · 3", "قبل الوصول · 3"],
				prompt: ["Un client demande une chambre accessible. Que précisez-vous ?", "A guest requests an accessible room. What do you clarify?", "Гость просит доступный номер. Что уточните?", "طلب ضيف غرفة مهيأة. ماذا تستوضح؟"],
				hint: ["Confirmez les détails par écrit.", "Confirm details in writing.", "Подтвердите детали письменно.", "أكّد التفاصيل كتابة."],
				example: "Je demande quels aménagements lui sont utiles. Je vérifie précisément le trajet, la salle de bains et la disponibilité avant de confirmer."
			},
			{
				id: "hotel-pet",
				lesson: ["Avant le séjour", "Before arrival", "До приезда", "قبل الوصول"],
				topic: ["Avant le séjour · 4", "Before arrival · 4", "До приезда · 4", "قبل الوصول · 4"],
				prompt: ["Un voyageur vient avec un chien. Comment répondez-vous ?", "A guest is bringing a dog. How do you reply?", "Гость приезжает с собакой. Что ответите?", "سيحضر ضيف كلباً. كيف ترد؟"],
				hint: ["Confirmez les détails par écrit.", "Confirm details in writing.", "Подтвердите детали письменно.", "أكّد التفاصيل كتابة."],
				example: "Je consulte les conditions de l’établissement pour les dates demandées. Je précise les éventuels frais et les espaces concernés."
			},
			{
				id: "hotel-wifi",
				lesson: ["Pendant le séjour", "During the stay", "Во время проживания", "أثناء الإقامة"],
				topic: ["Pendant le séjour · 1", "During the stay · 1", "Во время проживания · 1", "أثناء الإقامة · 1"],
				prompt: ["Le Wi-Fi ne fonctionne pas avant une réunion. Comment aider ?", "Wi-Fi fails before a meeting. How do you help?", "Перед встречей пропал Wi-Fi. Как поможете?", "تعطلت الشبكة قبل اجتماع. كيف تساعد؟"],
				hint: ["Annoncez une action et un moment de suivi.", "Offer an action and a follow-up time.", "Назовите действие и срок обратной связи.", "حدّد إجراءً وموعداً للمتابعة."],
				example: "Je vérifie si la panne concerne tout l’étage. Je propose un espace où la connexion fonctionne et je transmets le problème au service technique."
			},
			{
				id: "hotel-room",
				lesson: ["Pendant le séjour", "During the stay", "Во время проживания", "أثناء الإقامة"],
				topic: ["Pendant le séjour · 2", "During the stay · 2", "Во время проживания · 2", "أثناء الإقامة · 2"],
				prompt: ["La chambre annoncée prête ne l’est pas. Que dites-vous ?", "A room marked ready is not ready. What do you say?", "Номер отмечен готовым по ошибке. Что скажете?", "الغرفة المسجلة كجاهزة ليست كذلك. ماذا تقول؟"],
				hint: ["Annoncez une action et un moment de suivi.", "Offer an action and a follow-up time.", "Назовите действие и срок обратной связи.", "حدّد إجراءً وموعداً للمتابعة."],
				example: "Je vous présente mes excuses. Je vérifie immédiatement avec l’étage si une autre chambre est prête et je reviens vers vous dans cinq minutes."
			},
			{
				id: "hotel-key",
				lesson: ["Pendant le séjour", "During the stay", "Во время проживания", "أثناء الإقامة"],
				topic: ["Pendant le séjour · 3", "During the stay · 3", "Во время проживания · 3", "أثناء الإقامة · 3"],
				prompt: ["Un visiteur demande le numéro de chambre d’un ami. Comment réagissez-vous ?", "A visitor wants a friend’s room number. What do you do?", "Посетитель просит номер комнаты друга. Как ответите?", "يريد زائر رقم غرفة صديقه. كيف ترد؟"],
				hint: ["Annoncez une action et un moment de suivi.", "Offer an action and a follow-up time.", "Назовите действие и срок обратной связи.", "حدّد إجراءً وموعداً للمتابعة."],
				example: "Je ne communique aucun numéro de chambre. Je propose de prendre un message selon la procédure de l’hôtel, sans confirmer la présence du client."
			},
			{
				id: "hotel-lost",
				lesson: ["Pendant le séjour", "During the stay", "Во время проживания", "أثناء الإقامة"],
				topic: ["Pendant le séjour · 4", "During the stay · 4", "Во время проживания · 4", "أثناء الإقامة · 4"],
				prompt: ["Un client a oublié son manteau. Quelles informations recueillez-vous ?", "A guest left a coat. What information do you collect?", "Гость забыл пальто. Что уточните?", "نسي ضيف معطفه. ما المعلومات المطلوبة؟"],
				hint: ["Annoncez une action et un moment de suivi.", "Offer an action and a follow-up time.", "Назовите действие и срок обратной связи.", "حدّد إجراءً وموعداً للمتابعة."],
				example: "Je demande une description, le dernier endroit où il l’a vu et un moyen de rappel. Je vérifie ensuite le registre des objets trouvés."
			},
			{
				id: "hotel-late",
				lesson: ["Départ et suivi", "Checkout and follow-up", "Выезд и сопровождение", "المغادرة والمتابعة"],
				topic: ["Départ et suivi · 1", "Checkout and follow-up · 1", "Выезд и сопровождение · 1", "المغادرة والمتابعة · 1"],
				prompt: ["Un départ à 17 h est demandé. Comment négociez-vous ?", "A guest wants a 5 pm checkout. How do you negotiate?", "Гость хочет выехать в 17 часов. Что предложите?", "يطلب ضيف المغادرة في الخامسة. ماذا تعرض؟"],
				hint: ["Détaillez la vérification et le dernier échange avec le client.", "Describe verification and the final exchange.", "Опишите проверку и последний разговор с гостем.", "صف التحقق وآخر تواصل مع الضيف."],
				example: "Je consulte les arrivées du jour. Si 17 heures est impossible, je propose l’heure la plus tardive disponible et une solution pour les bagages."
			},
			{
				id: "hotel-business",
				lesson: ["Départ et suivi", "Checkout and follow-up", "Выезд и сопровождение", "المغادرة والمتابعة"],
				topic: ["Départ et suivi · 2", "Checkout and follow-up · 2", "Выезд и сопровождение · 2", "المغادرة والمتابعة · 2"],
				prompt: ["Le client veut une facture au nom de sa société. Que vérifiez-vous ?", "A guest wants a company invoice. What do you check?", "Гость просит счёт на компанию. Что проверите?", "يريد الضيف فاتورة باسم الشركة. ماذا تتحقق منه؟"],
				hint: ["Détaillez la vérification et le dernier échange avec le client.", "Describe verification and the final exchange.", "Опишите проверку и последний разговор с гостем.", "صف التحقق وآخر تواصل مع الضيف."],
				example: "Je demande les coordonnées de facturation et je distingue les dépenses personnelles. Je fais relire les informations avant l’émission."
			},
			{
				id: "hotel-taxi",
				lesson: ["Départ et suivi", "Checkout and follow-up", "Выезд и сопровождение", "المغادرة والمتابعة"],
				topic: ["Départ et suivi · 3", "Checkout and follow-up · 3", "Выезд и сопровождение · 3", "المغادرة والمتابعة · 3"],
				prompt: ["Un taxi réservé n’arrive pas. Comment gérez-vous l’urgence ?", "A booked taxi is late. How do you handle the urgency?", "Заказанное такси не приехало. Как действуете?", "تأخرت سيارة الأجرة المحجوزة. كيف تتصرف؟"],
				hint: ["Détaillez la vérification et le dernier échange avec le client.", "Describe verification and the final exchange.", "Опишите проверку и последний разговор с гостем.", "صف التحقق وآخر تواصل مع الضيف."],
				example: "Je contacte le prestataire pour obtenir un délai fiable. Je vérifie l’heure limite du client et je propose une autre solution en évitant les doubles réservations."
			},
			{
				id: "hotel-queue",
				lesson: ["Départ et suivi", "Checkout and follow-up", "Выезд и сопровождение", "المغادرة والمتابعة"],
				topic: ["Départ et suivi · 4", "Checkout and follow-up · 4", "Выезд и сопровождение · 4", "المغادرة والمتابعة · 4"],
				prompt: ["Plusieurs départs coïncident avec la sonnerie du téléphone. Comment priorisez-vous ?", "Several guests check out while the phone rings. How do you prioritize?", "На выезде очередь, звонит телефон. Что в приоритете?", "يغادر عدة ضيوف والهاتف يرن. كيف ترتّب الأولويات؟"],
				hint: ["Détaillez la vérification et le dernier échange avec le client.", "Describe verification and the final exchange.", "Опишите проверку и последний разговор с гостем.", "صف التحقق وآخر تواصل مع الضيف."],
				example: "Je termine l’opération de paiement en cours. Je sollicite un collègue pour le téléphone ou je propose un rappel sans interrompre le contrôle de facture."
			},
			{
				id: "hotel-rating",
				lesson: ["Départ et suivi", "Checkout and follow-up", "Выезд и сопровождение", "المغادرة والمتابعة"],
				topic: ["Départ et suivi · 5", "Checkout and follow-up · 5", "Выезд и сопровождение · 5", "المغادرة والمتابعة · 5"],
				prompt: ["Un avis critique cite un problème déjà signalé. Que répondez-vous ?", "A review repeats a known issue. How do you reply?", "В отзыве повторилась старая жалоба. Что ответите?", "يرد في تقييم عيب معروف. كيف تجيب؟"],
				hint: ["Détaillez la vérification et le dernier échange avec le client.", "Describe verification and the final exchange.", "Опишите проверку и последний разговор с гостем.", "صف التحقق وآخر تواصل مع الضيف."],
				example: "Je remercie la personne, reconnais le désagrément et cite uniquement les actions déjà réalisées. Je poursuis en privé pour les détails du séjour."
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
			{
				id: "warehouse-count",
				lesson: ["Inventaire", "Inventory", "Инвентаризация", "الجرد"],
				topic: ["Inventaire · 1", "Inventory · 1", "Инвентаризация · 1", "الجرد · 1"],
				prompt: ["Le stock réel dépasse le système de cinq unités. Que faites-vous ?", "Physical stock exceeds records by five. What now?", "Фактически на пять единиц больше. Как поступите?", "المخزون الفعلي يزيد خمس قطع. ماذا تفعل؟"],
				hint: ["Précisez le contrôle puis la trace conservée.", "Name a check and the record you keep.", "Назовите проверку и способ фиксации.", "اذكر التحقق والسجل المحفوظ."],
				example: "Je fais un second comptage et je cherche une réception non enregistrée. Je transmets l’écart documenté avant tout ajustement."
			},
			{
				id: "warehouse-label",
				lesson: ["Inventaire", "Inventory", "Инвентаризация", "الجرد"],
				topic: ["Inventaire · 2", "Inventory · 2", "Инвентаризация · 2", "الجرد · 2"],
				prompt: ["Une étiquette est illisible. Comment identifier le colis ?", "How do you identify a box with an unreadable label?", "Как опознать коробку со стёртой этикеткой?", "كيف تحدّد طرداً بملصق غير مقروء؟"],
				hint: ["Précisez le contrôle puis la trace conservée.", "Name a check and the record you keep.", "Назовите проверку и способ фиксации.", "اذكر التحقق والسجل المحفوظ."],
				example: "Je rapproche le numéro de lot des documents disponibles. En cas de doute, je laisse le colis en attente de validation."
			},
			{
				id: "warehouse-empty",
				lesson: ["Inventaire", "Inventory", "Инвентаризация", "الجرد"],
				topic: ["Inventaire · 3", "Inventory · 3", "Инвентаризация · 3", "الجرد · 3"],
				prompt: ["Une case est vide malgré le stock annoncé. Que contrôlez-vous ?", "A bin is empty despite recorded stock. What do you check?", "Ячейка пуста вопреки учёту. Что проверите?", "الخانة فارغة رغم وجود رصيد. ماذا تفحص؟"],
				hint: ["Précisez le contrôle puis la trace conservée.", "Name a check and the record you keep.", "Назовите проверку и способ фиксации.", "اذكر التحقق والسجل المحفوظ."],
				example: "Je vérifie les derniers mouvements et les transferts en cours avant de signaler la rupture à l’équipe de préparation."
			},
			{
				id: "warehouse-cycle",
				lesson: ["Inventaire", "Inventory", "Инвентаризация", "الجرد"],
				topic: ["Inventaire · 4", "Inventory · 4", "Инвентаризация · 4", "الجرد · 4"],
				prompt: ["Comment compter sans fausser les mouvements en cours ?", "How do you count during stock movements?", "Как посчитать остатки во время перемещений?", "كيف تجرد أثناء حركة المخزون؟"],
				hint: ["Précisez le contrôle puis la trace conservée.", "Name a check and the record you keep.", "Назовите проверку и способ фиксации.", "اذكر التحقق والسجل المحفوظ."],
				example: "Je fixe une heure de référence avec l’équipe et je rapproche les entrées et sorties intervenues pendant le comptage."
			},
			{
				id: "warehouse-lot",
				lesson: ["Traçabilité", "Traceability", "Прослеживаемость", "التتبع"],
				topic: ["Traçabilité · 1", "Traceability · 1", "Прослеживаемость · 1", "التتبع · 1"],
				prompt: ["Deux lots identiques sont mélangés. Que séparez-vous ?", "Two similar batches are mixed. What do you separate?", "Перемешаны две партии одного товара. Что разделите?", "اختلطت دفعتان من المنتج نفسه. ماذا تفصل؟"],
				hint: ["Identifiez le lot, la destination et le responsable.", "Identify batch, destination and owner.", "Уточните партию, адресата и ответственного.", "حدّد الدفعة والوجهة والمسؤول."],
				example: "Je distingue les unités dont le lot est lisible de celles qui restent incertaines. Je demande une validation pour ces dernières."
			},
			{
				id: "warehouse-scanner",
				lesson: ["Traçabilité", "Traceability", "Прослеживаемость", "التتبع"],
				topic: ["Traçabilité · 2", "Traceability · 2", "Прослеживаемость · 2", "التتبع · 2"],
				prompt: ["Le lecteur enregistre deux fois un article. Comment le détecter ?", "How do you detect a duplicate scan?", "Как обнаружить двойное сканирование?", "كيف تكتشف المسح المكرر؟"],
				hint: ["Identifiez le lot, la destination et le responsable.", "Identify batch, destination and owner.", "Уточните партию, адресата и ответственного.", "حدّد الدفعة والوجهة والمسؤول."],
				example: "Je compare les quantités physiques à la ligne du terminal et je vérifie l’historique avant de demander une correction."
			},
			{
				id: "warehouse-transfer",
				lesson: ["Traçabilité", "Traceability", "Прослеживаемость", "التتبع"],
				topic: ["Traçabilité · 3", "Traceability · 3", "Прослеживаемость · 3", "التتبع · 3"],
				prompt: ["Un transfert reste ouvert le lendemain. Qui contactez-vous ?", "A transfer stays open overnight. Who do you contact?", "Перемещение не закрыто на следующий день. К кому обратитесь?", "بقي النقل مفتوحاً لليوم التالي. بمن تتصل؟"],
				hint: ["Identifiez le lot, la destination et le responsable.", "Identify batch, destination and owner.", "Уточните партию, адресата и ответственного.", "حدّد الدفعة والوجهة والمسؤول."],
				example: "Je contacte le point de départ puis la réception avec le numéro de transfert et la dernière heure enregistrée."
			},
			{
				id: "warehouse-reverse",
				lesson: ["Traçabilité", "Traceability", "Прослеживаемость", "التتبع"],
				topic: ["Traçabilité · 4", "Traceability · 4", "Прослеживаемость · 4", "التتبع · 4"],
				prompt: ["Un retour arrive sans numéro de dossier. Comment le suivez-vous ?", "How do you track a return without a case number?", "Как учесть возврат без номера заявки?", "كيف تتبع مرتجعاً بلا رقم ملف؟"],
				hint: ["Identifiez le lot, la destination et le responsable.", "Identify batch, destination and owner.", "Уточните партию, адресата и ответственного.", "حدّد الدفعة والوجهة والمسؤول."],
				example: "Je crée une référence provisoire selon la procédure et je conserve le lien avec le transporteur jusqu’à identification du dossier."
			},
			{
				id: "warehouse-route",
				lesson: ["Organisation", "Workflow", "Организация", "التنظيم"],
				topic: ["Organisation · 1", "Workflow · 1", "Организация · 1", "التنظيم · 1"],
				prompt: ["Comment réduire les allers-retours entre allées ?", "How would you reduce repeated aisle trips?", "Как сократить повторные проходы между рядами?", "كيف تقلل التنقل المتكرر بين الممرات؟"],
				hint: ["Expliquez votre priorité et comment vérifier le résultat.", "Explain your priority and outcome check.", "Объясните приоритет и контроль результата.", "اشرح الأولوية وكيف تتحقق من النتيجة."],
				example: "Je regroupe les lignes compatibles par zone et je mesure la distance par commande avant et après l’essai."
			},
			{
				id: "warehouse-peak",
				lesson: ["Organisation", "Workflow", "Организация", "التنظيم"],
				topic: ["Organisation · 2", "Workflow · 2", "Организация · 2", "التنظيم · 2"],
				prompt: ["Le volume double demain. Comment préparez-vous la relève ?", "Volume doubles tomorrow. How do you prepare the next shift?", "Завтра объём удвоится. Как подготовите смену?", "سيتضاعف الحجم غداً. كيف تجهز الوردية؟"],
				hint: ["Expliquez votre priorité et comment vérifier le résultat.", "Explain your priority and outcome check.", "Объясните приоритет и контроль результата.", "اشرح الأولوية وكيف تتحقق من النتيجة."],
				example: "Je partage le volume attendu par créneau, les postes à renforcer et les commandes déjà en attente."
			},
			{
				id: "warehouse-paper",
				lesson: ["Organisation", "Workflow", "Организация", "التنظيم"],
				topic: ["Organisation · 3", "Workflow · 3", "Организация · 3", "التنظيم · 3"],
				prompt: ["Le terminal tombe en panne. Comment éviter les doubles saisies ?", "A terminal fails. How do you prevent duplicate entries?", "Терминал сломался. Как избежать двойного ввода?", "تعطل الجهاز. كيف تمنع التسجيل المكرر؟"],
				hint: ["Expliquez votre priorité et comment vérifier le résultat.", "Explain your priority and outcome check.", "Объясните приоритет и контроль результата.", "اشرح الأولوية وكيف تتحقق من النتيجة."],
				example: "Je demande le support de secours prévu et je numérote les opérations. Une seule personne reprend la saisie après rétablissement."
			},
			{
				id: "warehouse-train",
				lesson: ["Organisation", "Workflow", "Организация", "التنظيم"],
				topic: ["Organisation · 4", "Workflow · 4", "Организация · 4", "التنظيم · 4"],
				prompt: ["Quelle tâche confier à un nouveau préparateur ?", "What first task would you assign a new picker?", "Какую первую задачу дадите новичку на сборке?", "ما أول مهمة تسندها لمجهز طلبات جديد؟"],
				hint: ["Expliquez votre priorité et comment vérifier le résultat.", "Explain your priority and outcome check.", "Объясните приоритет и контроль результата.", "اشرح الأولوية وكيف تتحقق من النتيجة."],
				example: "Je choisis une commande courte avec des références distinctes. Je fais une démonstration puis je contrôle avec lui chaque ligne."
			},
			{
				id: "warehouse-quality",
				lesson: ["Organisation", "Workflow", "Организация", "التنظيم"],
				topic: ["Organisation · 5", "Workflow · 5", "Организация · 5", "التنظيم · 5"],
				prompt: ["La cadence augmente mais les erreurs aussi. Que mesurez-vous ?", "Speed and errors both rise. What do you measure?", "Скорость и число ошибок выросли. Что измерите?", "ارتفعت السرعة والأخطاء معاً. ماذا تقيس؟"],
				hint: ["Expliquez votre priorité et comment vérifier le résultat.", "Explain your priority and outcome check.", "Объясните приоритет и контроль результата.", "اشرح الأولوية وكيف تتحقق من النتيجة."],
				example: "Je compare les erreurs pour mille lignes par zone et par créneau. Je teste une seconde vérification sur les références les plus confondues."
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
			{
				id: "restaurant-pace",
				lesson: ["Prise de commande", "Taking orders", "Приём заказа", "أخذ الطلب"],
				topic: ["Prise de commande · 1", "Taking orders · 1", "Приём заказа · 1", "أخذ الطلب · 1"],
				prompt: ["Comment demander si les plats doivent arriver ensemble ?", "How do you ask if dishes should arrive together?", "Как уточните, подавать ли всё одновременно?", "كيف تسأل عن تقديم الأطباق معاً؟"],
				hint: ["Montrez comment vous confirmez la demande.", "Show how you confirm the request.", "Покажите, как уточните заказ.", "وضّح كيف تؤكد الطلب."],
				example: "Préférez-vous que je fasse servir les plats dès qu’ils sont prêts ou souhaitez-vous attendre toute la table ?"
			},
			{
				id: "restaurant-choice",
				lesson: ["Prise de commande", "Taking orders", "Приём заказа", "أخذ الطلب"],
				topic: ["Prise de commande · 2", "Taking orders · 2", "Приём заказа · 2", "أخذ الطلب · 2"],
				prompt: ["Le client hésite entre deux desserts. Comment les présentez-vous ?", "How do you compare two desserts for a guest?", "Как опишете два десерта сомневающемуся гостю?", "كيف تقارن بين حلويين لضيف متردد؟"],
				hint: ["Montrez comment vous confirmez la demande.", "Show how you confirm the request.", "Покажите, как уточните заказ.", "وضّح كيف تؤكد الطلب."],
				example: "Si vous aimez les saveurs acidulées, je vous conseille la tarte au citron. Le fondant est plus riche et se sert chaud."
			},
			{
				id: "restaurant-change",
				lesson: ["Prise de commande", "Taking orders", "Приём заказа", "أخذ الطلب"],
				topic: ["Prise de commande · 3", "Taking orders · 3", "Приём заказа · 3", "أخذ الطلب · 3"],
				prompt: ["Une commande change après transmission. Quelle est votre première action ?", "An order changes after submission. What comes first?", "Заказ меняют после передачи на кухню. Ваш первый шаг?", "تغيّر الطلب بعد إرساله. ماذا تفعل أولاً؟"],
				hint: ["Montrez comment vous confirmez la demande.", "Show how you confirm the request.", "Покажите, как уточните заказ.", "وضّح كيف تؤكد الطلب."],
				example: "Je vérifie avec la cuisine si la préparation a commencé. Je confirme le changement au client seulement après accord et je mets le ticket à jour."
			},
			{
				id: "restaurant-language",
				lesson: ["Prise de commande", "Taking orders", "Приём заказа", "أخذ الطلب"],
				topic: ["Prise de commande · 4", "Taking orders · 4", "Приём заказа · 4", "أخذ الطلب · 4"],
				prompt: ["Comment servir une table sans langue commune ?", "How do you serve guests with no shared language?", "Как принять заказ без общего языка?", "كيف تخدم ضيوفاً بلا لغة مشتركة؟"],
				hint: ["Montrez comment vous confirmez la demande.", "Show how you confirm the request.", "Покажите, как уточните заказ.", "وضّح كيف تؤكد الطلب."],
				example: "Je montre les plats sur la carte et je confirme les quantités par écrit. Pour une demande complexe, je cherche un collègue qui parle leur langue."
			},
			{
				id: "restaurant-course",
				lesson: ["Coordination en salle", "Floor coordination", "Работа в зале", "تنسيق الصالة"],
				topic: ["Coordination en salle · 1", "Floor coordination · 1", "Работа в зале · 1", "تنسيق الصالة · 1"],
				prompt: ["Comment synchroniser les entrées et les plats ?", "How do you coordinate starters and mains?", "Как согласовать подачу закусок и горячего?", "كيف تنسق المقبلات والأطباق الرئيسية؟"],
				hint: ["Précisez qui reçoit l’information et à quel moment.", "Say who needs the information and when.", "Уточните, кому и когда передадите информацию.", "حدّد من يحتاج المعلومة ومتى."],
				example: "Je surveille l’avancement des entrées et je confirme avec la cuisine le moment de lancer la suite. Je tiens compte du rythme demandé par la table."
			},
			{
				id: "restaurant-missing",
				lesson: ["Coordination en salle", "Floor coordination", "Работа в зале", "تنسيق الصالة"],
				topic: ["Coordination en salle · 2", "Floor coordination · 2", "Работа в зале · 2", "تنسيق الصالة · 2"],
				prompt: ["Une assiette manque sur une table de six. Que faites-vous ?", "One dish is missing at a table of six. What now?", "Столу из шести гостей не принесли одно блюдо. Что делать?", "ينقص طبق لطاولة من ستة. ماذا تفعل؟"],
				hint: ["Précisez qui reçoit l’information et à quel moment.", "Say who needs the information and when.", "Уточните, кому и когда передадите информацию.", "حدّد من يحتاج المعلومة ومتى."],
				example: "Je compare le bon aux plats servis puis je demande à la cuisine un délai précis. Je préviens la personne concernée sans attendre une relance."
			},
			{
				id: "restaurant-section",
				lesson: ["Coordination en salle", "Floor coordination", "Работа в зале", "تنسيق الصالة"],
				topic: ["Coordination en salle · 3", "Floor coordination · 3", "Работа в зале · 3", "تنسيق الصالة · 3"],
				prompt: ["Vous reprenez un rang en plein service. Que demandez-vous ?", "You take over a section mid-service. What do you ask?", "Принимаете зону в разгар смены. Что спросите?", "تستلم قسماً أثناء الخدمة. ماذا تسأل؟"],
				hint: ["Précisez qui reçoit l’information et à quel moment.", "Say who needs the information and when.", "Уточните, кому и когда передадите информацию.", "حدّد من يحتاج المعلومة ومتى."],
				example: "Je demande quelles tables ont commandé, lesquelles attendent un plat et quelles additions sont ouvertes. Je note les demandes encore sans réponse."
			},
			{
				id: "restaurant-waitlist",
				lesson: ["Coordination en salle", "Floor coordination", "Работа в зале", "تنسيق الصالة"],
				topic: ["Coordination en salle · 4", "Floor coordination · 4", "Работа в зале · 4", "تنسيق الصالة · 4"],
				prompt: ["Deux groupes réclament la même table. Comment tranchez-vous ?", "Two parties claim the same table. How do you decide?", "Две компании претендуют на один стол. Как решите?", "مجموعتان تطلبان الطاولة نفسها. كيف تقرر؟"],
				hint: ["Précisez qui reçoit l’information et à quel moment.", "Say who needs the information and when.", "Уточните, кому и когда передадите информацию.", "حدّد من يحتاج المعلومة ومتى."],
				example: "Je consulte les réservations et l’ordre d’arrivée. J’explique le critère retenu et je propose une autre table ou une estimation d’attente."
			},
			{
				id: "restaurant-cold",
				lesson: ["Qualité du service", "Service quality", "Качество сервиса", "جودة الخدمة"],
				topic: ["Qualité du service · 1", "Service quality · 1", "Качество сервиса · 1", "جودة الخدمة · 1"],
				prompt: ["Le client trouve son plat froid. Que répondez-vous ?", "A guest says the dish is cold. How do you respond?", "Гость жалуется на холодное блюдо. Что ответите?", "يقول الضيف إن الطبق بارد. ماذا تقول؟"],
				hint: ["Donnez une réplique puis l’action associée.", "Give a line of dialogue and the action behind it.", "Приведите реплику и последующее действие.", "اذكر عبارة ثم الإجراء المرتبط بها."],
				example: "Je suis désolé. Puis-je reprendre votre assiette pour voir avec la cuisine comment vous servir le plat à la bonne température ?"
			},
			{
				id: "restaurant-rush",
				lesson: ["Qualité du service", "Service quality", "Качество сервиса", "جودة الخدمة"],
				topic: ["Qualité du service · 2", "Service quality · 2", "Качество сервиса · 2", "جودة الخدمة · 2"],
				prompt: ["Un client doit quitter la table avant le dessert. Que proposez-vous ?", "A guest must leave before dessert. What do you offer?", "Гостю нужно уйти до десерта. Что предложите?", "على الضيف المغادرة قبل الحلوى. ماذا تقترح؟"],
				hint: ["Donnez une réplique puis l’action associée.", "Give a line of dialogue and the action behind it.", "Приведите реплику и последующее действие.", "اذكر عبارة ثم الإجراء المرتبط بها."],
				example: "Je vérifie si le dessert peut être annulé ou emporté. Je prépare ensuite l’addition pour éviter une attente supplémentaire."
			},
			{
				id: "restaurant-billerror",
				lesson: ["Qualité du service", "Service quality", "Качество сервиса", "جودة الخدمة"],
				topic: ["Qualité du service · 3", "Service quality · 3", "Качество сервиса · 3", "جودة الخدمة · 3"],
				prompt: ["Un article inconnu figure sur l’addition. Comment vérifiez-vous ?", "An unknown item appears on the bill. How do you check?", "В счёте лишняя позиция. Как проверите?", "بند غير معروف في الحساب. كيف تتحقق؟"],
				hint: ["Donnez une réplique puis l’action associée.", "Give a line of dialogue and the action behind it.", "Приведите реплику и последующее действие.", "اذكر عبارة ثم الإجراء المرتبط بها."],
				example: "Je rapproche le ticket de commande du numéro de table. Si l’article a été imputé au mauvais endroit, je demande sa correction avant le paiement."
			},
			{
				id: "restaurant-regular",
				lesson: ["Qualité du service", "Service quality", "Качество сервиса", "جودة الخدمة"],
				topic: ["Qualité du service · 4", "Service quality · 4", "Качество сервиса · 4", "جودة الخدمة · 4"],
				prompt: ["Comment accueillir un habitué sans présumer de ses goûts ?", "How do you welcome a regular without assuming preferences?", "Как встретить постоянного гостя, не навязывая привычный выбор?", "كيف تستقبل ضيفاً معتاداً دون افتراض تفضيلاته؟"],
				hint: ["Donnez une réplique puis l’action associée.", "Give a line of dialogue and the action behind it.", "Приведите реплику и последующее действие.", "اذكر عبارة ثم الإجراء المرتبط بها."],
				example: "Bonjour, ravi de vous revoir. Souhaitez-vous retrouver votre table habituelle ou préférez-vous essayer la terrasse aujourd’hui ?"
			},
			{
				id: "restaurant-closing",
				lesson: ["Qualité du service", "Service quality", "Качество сервиса", "جودة الخدمة"],
				topic: ["Qualité du service · 5", "Service quality · 5", "Качество сервиса · 5", "جودة الخدمة · 5"],
				prompt: ["Que vérifiez-vous avant de quitter votre rang ?", "What do you check before leaving your section?", "Что проверите перед уходом из своей зоны?", "ماذا تراجع قبل مغادرة قسمك؟"],
				hint: ["Donnez une réplique puis l’action associée.", "Give a line of dialogue and the action behind it.", "Приведите реплику и последующее действие.", "اذكر عبارة ثم الإجراء المرتبط بها."],
				example: "Je vérifie les additions ouvertes et les dernières demandes, puis je transmets les points en attente au collègue qui prend le relais."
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
			{
				id: "hr-switch",
				lesson: ["Parcours professionnel", "Career story", "Карьерный путь", "المسار المهني"],
				topic: ["Parcours professionnel · 1", "Career story · 1", "Карьерный путь · 1", "المسار المهني · 1"],
				prompt: ["Pourquoi changer de métier maintenant ?", "Why change careers now?", "Почему меняете профессию сейчас?", "لماذا تغيّر مهنتك الآن؟"],
				hint: ["Reliez une expérience précise au poste visé.", "Connect one experience to the role.", "Свяжите конкретный опыт с вакансией.", "اربط خبرة محددة بالوظيفة."],
				example: "En vente, j’ai découvert que je préférais analyser les retours clients. J’ai suivi une formation et construit un premier tableau de suivi pour tester ce choix."
			},
			{
				id: "hr-gap",
				lesson: ["Parcours professionnel", "Career story", "Карьерный путь", "المسار المهني"],
				topic: ["Parcours professionnel · 2", "Career story · 2", "Карьерный путь · 2", "المسار المهني · 2"],
				prompt: ["Comment expliquez-vous cette pause sur votre CV ?", "How do you explain this gap in your CV?", "Как объясните перерыв в резюме?", "كيف تشرح هذه الفجوة في سيرتك؟"],
				hint: ["Reliez une expérience précise au poste visé.", "Connect one experience to the role.", "Свяжите конкретный опыт с вакансией.", "اربط خبرة محددة بالوظيفة."],
				example: "J’ai interrompu mon activité pour un projet personnel. Pour préparer ma reprise, j’ai actualisé mes compétences et réalisé une mission courte."
			},
			{
				id: "hr-first",
				lesson: ["Parcours professionnel", "Career story", "Карьерный путь", "المسار المهني"],
				topic: ["Parcours professionnel · 3", "Career story · 3", "Карьерный путь · 3", "المسار المهني · 3"],
				prompt: ["Sans expérience salariée, quelle preuve de compétence apportez-vous ?", "Without paid experience, how can you show your skills?", "Как подтвердите навыки без опыта работы по найму?", "كيف تثبت مهاراتك دون خبرة مدفوعة؟"],
				hint: ["Reliez une expérience précise au poste visé.", "Connect one experience to the role.", "Свяжите конкретный опыт с вакансией.", "اربط خبرة محددة بالوظيفة."],
				example: "Je peux vous montrer un projet associatif. J’ai organisé les inscriptions et vérifié les doublons avant la remise de la liste à l’équipe."
			},
			{
				id: "hr-ownership",
				lesson: ["Parcours professionnel", "Career story", "Карьерный путь", "المسار المهني"],
				topic: ["Parcours professionnel · 4", "Career story · 4", "Карьерный путь · 4", "المسار المهني · 4"],
				prompt: ["Dans ce projet collectif, quelle partie avez-vous réalisée seul ?", "What part of this team project did you own?", "Что в командном проекте сделали лично вы?", "ما الجزء الذي أنجزته بنفسك في المشروع الجماعي؟"],
				hint: ["Reliez une expérience précise au poste visé.", "Connect one experience to the role.", "Свяжите конкретный опыт с вакансией.", "اربط خبرة محددة بالوظيفة."],
				example: "Nous avons choisi le format ensemble. J’ai pris en charge les entretiens utilisateurs, rédigé la synthèse et présenté les trois demandes prioritaires."
			},
			{
				id: "hr-strength",
				lesson: ["Parcours professionnel", "Career story", "Карьерный путь", "المسار المهني"],
				topic: ["Parcours professionnel · 5", "Career story · 5", "Карьерный путь · 5", "المسار المهني · 5"],
				prompt: ["Quel point fort vos collègues remarquent-ils ?", "What strength do teammates notice in you?", "Какое ваше сильное качество отмечают коллеги?", "ما نقطة القوة التي يلاحظها زملاؤك؟"],
				hint: ["Reliez une expérience précise au poste visé.", "Connect one experience to the role.", "Свяжите конкретный опыт с вакансией.", "اربط خبرة محددة بالوظيفة."],
				example: "On me confie souvent les transmissions de fin de journée. Je distingue les décisions prises des points à vérifier et je nomme la personne chargée du suivi."
			},
			{
				id: "hr-weak",
				lesson: ["Parcours professionnel", "Career story", "Карьерный путь", "المسار المهني"],
				topic: ["Parcours professionnel · 6", "Career story · 6", "Карьерный путь · 6", "المسار المهني · 6"],
				prompt: ["Quelle compétence développez-vous actuellement ?", "Which skill are you developing now?", "Какой навык сейчас развиваете?", "أي مهارة تطورها حالياً؟"],
				hint: ["Reliez une expérience précise au poste visé.", "Connect one experience to the role.", "Свяжите конкретный опыт с вакансией.", "اربط خبرة محددة بالوظيفة."],
				example: "Je travaille mes présentations courtes en français. Chaque semaine, je résume un projet en deux minutes et je demande à un collègue ce qu’il a retenu."
			},
			{
				id: "hr-conflict",
				lesson: ["Situations d’équipe", "Team scenarios", "Работа в команде", "مواقف الفريق"],
				topic: ["Situations d’équipe · 1", "Team scenarios · 1", "Работа в команде · 1", "مواقف الفريق · 1"],
				prompt: ["Deux responsables donnent des priorités opposées. Comment arbitrez-vous ?", "Two managers set conflicting priorities. What do you do?", "Два руководителя дали противоречивые приоритеты. Что делать?", "مديران يحددان أولويات متعارضة. ماذا تفعل؟"],
				hint: ["Présentez le contexte, votre action et son effet.", "Describe context, action and impact.", "Опишите ситуацию, своё действие и эффект.", "صف السياق والإجراء والنتيجة."],
				example: "Je précise les deux échéances et le coût de chaque retard. Je propose un ordre commun et je demande aux responsables de confirmer la décision ensemble."
			},
			{
				id: "hr-feedback",
				lesson: ["Situations d’équipe", "Team scenarios", "Работа в команде", "مواقف الفريق"],
				topic: ["Situations d’équipe · 2", "Team scenarios · 2", "Работа в команде · 2", "مواقف الفريق · 2"],
				prompt: ["Quel retour difficile vous a fait progresser ?", "What difficult feedback helped you improve?", "Какая неприятная обратная связь помогла вам вырасти?", "ما النقد الصعب الذي ساعدك على التطور؟"],
				hint: ["Présentez le contexte, votre action et son effet.", "Describe context, action and impact.", "Опишите ситуацию, своё действие и эффект.", "صف السياق والإجراء والنتيجة."],
				example: "Ma responsable trouvait mes comptes rendus trop longs. J’ai placé la décision en première ligne et demandé aux lecteurs si la prochaine action était claire."
			},
			{
				id: "hr-late",
				lesson: ["Situations d’équipe", "Team scenarios", "Работа в команде", "مواقف الفريق"],
				topic: ["Situations d’équipe · 3", "Team scenarios · 3", "Работа в команде · 3", "مواقف الفريق · 3"],
				prompt: ["Vous allez manquer une échéance. Quand prévenez-vous ?", "You will miss a deadline. When do you speak up?", "Когда предупредите о срыве срока?", "متى تبلغ الفريق بأنك ستتأخر عن الموعد؟"],
				hint: ["Présentez le contexte, votre action et son effet.", "Describe context, action and impact.", "Опишите ситуацию, своё действие и эффект.", "صف السياق والإجراء والنتيجة."],
				example: "Dès que le risque devient concret, j’annonce ce qui reste à faire. Je propose une livraison partielle à la date prévue et une date réaliste pour la suite."
			},
			{
				id: "hr-coach",
				lesson: ["Situations d’équipe", "Team scenarios", "Работа в команде", "مواقف الفريق"],
				topic: ["Situations d’équipe · 4", "Team scenarios · 4", "Работа в команде · 4", "مواقف الفريق · 4"],
				prompt: ["Comment accompagnez-vous un collègue débutant ?", "How do you support a new teammate?", "Как помогаете новичку?", "كيف تساعد زميلاً مبتدئاً؟"],
				hint: ["Présentez le contexte, votre action et son effet.", "Describe context, action and impact.", "Опишите ситуацию, своё действие и эффект.", "صف السياق والإجراء والنتيجة."],
				example: "Je montre une tâche complète, puis je le laisse la refaire avec ses mots. Le lendemain, nous revenons sur la partie qui lui a posé problème."
			},
			{
				id: "hr-disagree",
				lesson: ["Situations d’équipe", "Team scenarios", "Работа в команде", "مواقف الفريق"],
				topic: ["Situations d’équipe · 5", "Team scenarios · 5", "Работа в команде · 5", "مواقف الفريق · 5"],
				prompt: ["Que faites-vous si votre proposition est refusée ?", "What if your proposal is rejected?", "Что сделаете, если вашу идею отклонили?", "ماذا تفعل إذا رُفض اقتراحك؟"],
				hint: ["Présentez le contexte, votre action et son effet.", "Describe context, action and impact.", "Опишите ситуацию, своё действие и эффект.", "صف السياق والإجراء والنتيجة."],
				example: "Je demande quel critère a pesé le plus. Je soutiens la décision commune et je garde une trace des hypothèses à revoir si les résultats changent."
			},
			{
				id: "hr-remote",
				lesson: ["Situations d’équipe", "Team scenarios", "Работа в команде", "مواقف الفريق"],
				topic: ["Situations d’équipe · 6", "Team scenarios · 6", "Работа в команде · 6", "مواقف الفريق · 6"],
				prompt: ["Comment évitez-vous les malentendus à distance ?", "How do you avoid remote misunderstandings?", "Как избегаете недопонимания на удалёнке?", "كيف تتجنب سوء الفهم عند العمل عن بعد؟"],
				hint: ["Présentez le contexte, votre action et son effet.", "Describe context, action and impact.", "Опишите ситуацию, своё действие и эффект.", "صف السياق والإجراء والنتيجة."],
				example: "Après un échange oral, je partage un résumé avec le responsable et la date de chaque tâche. Je demande une confirmation pour les décisions difficiles à annuler."
			},
			{
				id: "hr-salary",
				lesson: ["Conditions et intégration", "Terms and onboarding", "Условия и адаптация", "الشروط والاندماج"],
				topic: ["Conditions et intégration · 1", "Terms and onboarding · 1", "Условия и адаптация · 1", "الشروط والاندماج · 1"],
				prompt: ["Quelles sont vos attentes salariales ?", "What are your salary expectations?", "Какие у вас ожидания по зарплате?", "ما توقعاتك للراتب؟"],
				hint: ["Distinguez vos préférences, vos limites et les questions ouvertes.", "Separate preferences, constraints and open questions.", "Разделите пожелания, ограничения и вопросы.", "ميّز بين التفضيلات والقيود والأسئلة المفتوحة."],
				example: "Avant de préciser ma fourchette, pourriez-vous confirmer le périmètre et la part variable ? Je préfère comparer les offres sur la même base annuelle brute."
			},
			{
				id: "hr-travel",
				lesson: ["Conditions et intégration", "Terms and onboarding", "Условия и адаптация", "الشروط والاندماج"],
				topic: ["Conditions et intégration · 2", "Terms and onboarding · 2", "Условия и адаптация · 2", "الشروط والاندماج · 2"],
				prompt: ["Êtes-vous disponible pour des déplacements réguliers ?", "Can you travel regularly for work?", "Готовы к регулярным командировкам?", "هل يمكنك السفر المنتظم للعمل؟"],
				hint: ["Distinguez vos préférences, vos limites et les questions ouvertes.", "Separate preferences, constraints and open questions.", "Разделите пожелания, ограничения и вопросы.", "ميّز بين التفضيلات والقيود والأسئلة المفتوحة."],
				example: "Je peux prévoir deux déplacements par mois si les dates sont communiquées à l’avance. Quelle est la durée habituelle des missions ?"
			},
			{
				id: "hr-shift",
				lesson: ["Conditions et intégration", "Terms and onboarding", "Условия и адаптация", "الشروط والاندماج"],
				topic: ["Conditions et intégration · 3", "Terms and onboarding · 3", "Условия и адаптация · 3", "الشروط والاندماج · 3"],
				prompt: ["Comment discutez-vous d’un horaire incompatible avec vos contraintes ?", "How do you discuss a shift you cannot cover?", "Как обсудить неподходящий график?", "كيف تناقش وردية لا تناسب ظروفك؟"],
				hint: ["Distinguez vos préférences, vos limites et les questions ouvertes.", "Separate preferences, constraints and open questions.", "Разделите пожелания, ограничения и вопросы.", "ميّز بين التفضيلات والقيود والأسئلة المفتوحة."],
				example: "Je ne suis pas disponible le mardi soir. En revanche, je peux prendre le créneau du jeudi. Est-ce compatible avec la rotation de l’équipe ?"
			},
			{
				id: "hr-france",
				lesson: ["Conditions et intégration", "Terms and onboarding", "Условия и адаптация", "الشروط والاندماج"],
				topic: ["Conditions et intégration · 4", "Terms and onboarding · 4", "Условия и адаптация · 4", "الشروط والاندماج · 4"],
				prompt: ["Pourquoi souhaitez-vous travailler en France ?", "Why do you want to work in France?", "Почему хотите работать во Франции?", "لماذا ترغب في العمل في فرنسا؟"],
				hint: ["Distinguez vos préférences, vos limites et les questions ouvertes.", "Separate preferences, constraints and open questions.", "Разделите пожелания, ограничения и вопросы.", "ميّز بين التفضيلات والقيود والأسئلة المفتوحة."],
				example: "Je développe déjà des outils pour des usagers francophones. Je veux travailler plus près de ces utilisateurs et mener les entretiens de terrain en français."
			},
			{
				id: "hr-month",
				lesson: ["Conditions et intégration", "Terms and onboarding", "Условия и адаптация", "الشروط والاندماج"],
				topic: ["Conditions et intégration · 5", "Terms and onboarding · 5", "Условия и адаптация · 5", "الشروط والاندماج · 5"],
				prompt: ["Comment organiseriez-vous votre premier mois ?", "How would you organize your first month?", "Как организуете первый месяц работы?", "كيف تنظم شهرك الأول؟"],
				hint: ["Distinguez vos préférences, vos limites et les questions ouvertes.", "Separate preferences, constraints and open questions.", "Разделите пожелания, ограничения и вопросы.", "ميّز بين التفضيلات والقيود والأسئلة المفتوحة."],
				example: "La première semaine, je rencontre les personnes clés et j’observe le travail quotidien. Ensuite, je prends une tâche limitée et je demande un bilan avant la fin du mois."
			},
			{
				id: "hr-offer",
				lesson: ["Conditions et intégration", "Terms and onboarding", "Условия и адаптация", "الشروط والاندماج"],
				topic: ["Conditions et intégration · 6", "Terms and onboarding · 6", "Условия и адаптация · 6", "الشروط والاندماج · 6"],
				prompt: ["Comment comparez-vous deux offres ?", "How do you compare two offers?", "Как сравниваете два предложения о работе?", "كيف تقارن عرضين للعمل؟"],
				hint: ["Distinguez vos préférences, vos limites et les questions ouvertes.", "Separate preferences, constraints and open questions.", "Разделите пожелания, ограничения и вопросы.", "ميّز بين التفضيلات والقيود والأسئلة المفتوحة."],
				example: "Je compare les missions réelles, l’accompagnement et les conditions pratiques. Pour départager deux offres proches, je demande un exemple de projet confié à une nouvelle recrue."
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
			{
				id: "case-ops-ratio",
				lesson: ["Mesures du service", "Service metrics", "Метрики сервиса", "مقاييس الخدمة"],
				topic: ["Mesures du service · 1", "Service metrics · 1", "Метрики сервиса · 1", "مقاييس الخدمة · 1"],
				prompt: ["Que signifie un taux de réservation réussie ?", "What is a successful booking rate?", "Как определить долю успешных записей?", "كيف تعرّف نسبة نجاح الحجز؟"],
				hint: ["Précisez la population, la période et le dénominateur.", "Define population, period and denominator.", "Уточните выборку, период и знаменатель.", "حدّد العينة والفترة والمقام."],
				example: "Je divise les réservations confirmées par les tentatives valides sur la même période. Je distingue un abandon volontaire d’une erreur technique."
			},
			{
				id: "case-ops-average",
				lesson: ["Mesures du service", "Service metrics", "Метрики сервиса", "مقاييس الخدمة"],
				topic: ["Mesures du service · 2", "Service metrics · 2", "Метрики сервиса · 2", "مقاييس الخدمة · 2"],
				prompt: ["La moyenne est stable mais des plaintes arrivent. Que manque-t-il ?", "The mean is stable but complaints rise. What is missing?", "Среднее стабильно, жалоб больше. Что упустили?", "المتوسط ثابت والشكاوى تزيد. ما الناقص؟"],
				hint: ["Précisez la population, la période et le dénominateur.", "Define population, period and denominator.", "Уточните выборку, период и знаменатель.", "حدّد العينة والفترة والمقام."],
				example: "Je regarde les requêtes les plus lentes, puis je segmente par plateforme. Une petite population peut subir une forte hausse invisible dans la moyenne."
			},
			{
				id: "case-ops-sample",
				lesson: ["Mesures du service", "Service metrics", "Метрики сервиса", "مقاييس الخدمة"],
				topic: ["Mesures du service · 3", "Service metrics · 3", "Метрики сервиса · 3", "مقاييس الخدمة · 3"],
				prompt: ["Deux échecs sur cinq essais déclenchent une alerte. Est-elle utile ?", "Two failures in five attempts trigger an alert. Is it useful?", "Две ошибки из пяти вызвали тревогу. Насколько она полезна?", "فشلت محاولتان من خمس. هل التنبيه مفيد؟"],
				hint: ["Précisez la population, la période et le dénominateur.", "Define population, period and denominator.", "Уточните выборку, период и знаменатель.", "حدّد العينة والفترة والمقام."],
				example: "Je vérifie le volume habituel et la criticité du parcours. Je complète le taux par le nombre d’erreurs et une fenêtre plus longue."
			},
			{
				id: "case-ops-cost",
				lesson: ["Mesures du service", "Service metrics", "Метрики сервиса", "مقاييس الخدمة"],
				topic: ["Mesures du service · 4", "Service metrics · 4", "Метрики сервиса · 4", "مقاييس الخدمة · 4"],
				prompt: ["Le coût des métriques double. Quel détail vérifiez-vous ?", "Metrics costs double. What detail do you check?", "Расходы на метрики удвоились. Что проверите?", "تضاعفت تكلفة المقاييس. ماذا تفحص؟"],
				hint: ["Précisez la population, la période et le dénominateur.", "Define population, period and denominator.", "Уточните выборку, период и знаменатель.", "حدّد العينة والفترة والمقام."],
				example: "Je cherche des étiquettes ayant trop de valeurs distinctes. Je remplace les chemins contenant des identifiants par des noms de routes stables."
			},
			{
				id: "case-ops-device",
				lesson: ["Diagnostic en direct", "Live diagnosis", "Диагностика сбоя", "التشخيص المباشر"],
				topic: ["Diagnostic en direct · 1", "Live diagnosis · 1", "Диагностика сбоя · 1", "التشخيص المباشر · 1"],
				prompt: ["Seuls les téléphones Android échouent. Comment isolez-vous la cause ?", "Only Android phones fail. How do you isolate the cause?", "Сбой только на Android. Как локализуете причину?", "الفشل على أندرويد فقط. كيف تعزل السبب؟"],
				hint: ["Formulez une hypothèse et le test qui pourrait la réfuter.", "State a hypothesis and how to disprove it.", "Назовите гипотезу и способ её опровергнуть.", "اقترح فرضية واختباراً قد ينفيها."],
				example: "Je compare les versions installées sur un même réseau et le même scénario. Si une seule version échoue, je cherche le premier changement entre les deux."
			},
			{
				id: "case-ops-queue",
				lesson: ["Diagnostic en direct", "Live diagnosis", "Диагностика сбоя", "التشخيص المباشر"],
				topic: ["Diagnostic en direct · 2", "Live diagnosis · 2", "Диагностика сбоя · 2", "التشخيص المباشر · 2"],
				prompt: ["Les confirmations arrivent vingt minutes après la réservation. Que suivez-vous ?", "Confirmations arrive twenty minutes late. What do you trace?", "Подтверждения приходят на 20 минут позже. Что отследите?", "تتأخر التأكيدات عشرين دقيقة. ماذا تتبع؟"],
				hint: ["Formulez une hypothèse et le test qui pourrait la réfuter.", "State a hypothesis and how to disprove it.", "Назовите гипотезу и способ её опровергнуть.", "اقترح فرضية واختباراً قد ينفيها."],
				example: "Je compare les heures de création, de mise en file et d’envoi. L’âge du plus ancien message indique si le retard s’accumule avant le traitement."
			},
			{
				id: "case-ops-region",
				lesson: ["Diagnostic en direct", "Live diagnosis", "Диагностика сбоя", "التشخيص المباشر"],
				topic: ["Diagnostic en direct · 3", "Live diagnosis · 3", "Диагностика сбоя · 3", "التشخيص المباشر · 3"],
				prompt: ["Un seul site géographique est touché. Quel témoin choisissez-vous ?", "One region is affected. What control do you choose?", "Проблема в одном регионе. С чем сравните?", "تأثرت منطقة واحدة. بماذا تقارنها؟"],
				hint: ["Formulez une hypothèse et le test qui pourrait la réfuter.", "State a hypothesis and how to disprove it.", "Назовите гипотезу и способ её опровергнуть.", "اقترح فرضية واختباراً قد ينفيها."],
				example: "Je choisis une région de trafic et de version comparables. Je compare ensuite les dépendances locales avant d’attribuer l’écart au logiciel."
			},
			{
				id: "case-ops-trace",
				lesson: ["Diagnostic en direct", "Live diagnosis", "Диагностика сбоя", "التشخيص المباشر"],
				topic: ["Diagnostic en direct · 4", "Live diagnosis · 4", "Диагностика сбоя · 4", "التشخيص المباشر · 4"],
				prompt: ["Une trace s’arrête au milieu du parcours. Que concluez-vous ?", "A trace ends midway. What do you conclude?", "Трасса оборвалась на середине. Какой вывод?", "ينقطع التتبع في المنتصف. ماذا تستنتج؟"],
				hint: ["Formulez une hypothèse et le test qui pourrait la réfuter.", "State a hypothesis and how to disprove it.", "Назовите гипотезу и способ её опровергнуть.", "اقترح فرضية واختباراً قد ينفيها."],
				example: "Je vérifie la propagation du contexte et l’échantillonnage. Je consulte les compteurs du service suivant avant de conclure que la requête n’y est jamais arrivée."
			},
			{
				id: "case-ops-end",
				lesson: ["Après incident", "After an incident", "После инцидента", "بعد الحادث"],
				topic: ["Après incident · 1", "After an incident · 1", "После инцидента · 1", "بعد الحادث · 1"],
				prompt: ["Quand annoncez-vous la fin d’une panne ?", "When do you declare recovery?", "Когда объявите об окончании сбоя?", "متى تعلن انتهاء العطل؟"],
				hint: ["Désignez un responsable et un critère de clôture.", "Name an owner and a closure criterion.", "Назовите ответственного и критерий завершения.", "حدّد المسؤول ومعيار الإغلاق."],
				example: "J’attends que les parcours critiques fonctionnent pendant la période convenue. Je vérifie aussi le traitement des opérations restées en attente."
			},
			{
				id: "case-ops-timeline",
				lesson: ["Après incident", "After an incident", "После инцидента", "بعد الحادث"],
				topic: ["Après incident · 2", "After an incident · 2", "После инцидента · 2", "بعد الحادث · 2"],
				prompt: ["Deux équipes donnent des horaires différents. Comment reconstruire la chronologie ?", "Teams give conflicting times. How do you rebuild the timeline?", "Как восстановить хронологию при разных отметках времени?", "كيف ترتب الأحداث عند اختلاف التوقيت؟"],
				hint: ["Désignez un responsable et un critère de clôture.", "Name an owner and a closure criterion.", "Назовите ответственного и критерий завершения.", "حدّد المسؤول ومعيار الإغلاق."],
				example: "Je convertis les événements dans le même fuseau et je sépare le début mesuré du premier signalement humain. Je marque les heures encore incertaines."
			},
			{
				id: "case-ops-action",
				lesson: ["Après incident", "After an incident", "После инцидента", "بعد الحادث"],
				topic: ["Après incident · 3", "After an incident · 3", "После инцидента · 3", "بعد الحادث · 3"],
				prompt: ["Comment éviter qu’un compte rendu reste sans suite ?", "How do you make a review lead to action?", "Как добиться действий после разбора?", "كيف تضمن تنفيذ نتائج المراجعة؟"],
				hint: ["Désignez un responsable et un critère de clôture.", "Name an owner and a closure criterion.", "Назовите ответственного и критерий завершения.", "حدّد المسؤول ومعيار الإغلاق."],
				example: "Je transforme chaque action retenue en tâche avec responsable et date. La priorité va à une vérification automatique qui reproduit le défaut."
			},
			{
				id: "case-ops-drill",
				lesson: ["Après incident", "After an incident", "После инцидента", "بعد الحادث"],
				topic: ["Après incident · 4", "After an incident · 4", "После инцидента · 4", "بعد الحادث · 4"],
				prompt: ["Comment vérifier le nouveau guide d’astreinte ?", "How do you validate the new on-call guide?", "Как проверить новую инструкцию дежурного?", "كيف تختبر دليل المناوبة الجديد؟"],
				hint: ["Désignez un responsable et un critère de clôture.", "Name an owner and a closure criterion.", "Назовите ответственного и критерий завершения.", "حدّد المسؤول ومعيار الإغلاق."],
				example: "Je demande à un collègue qui ne l’a pas écrit de traiter un incident simulé. Nous chronométrons la première décision et corrigeons les passages ambigus."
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
			{
				id: "case-sales-weather",
				lesson: ["Conseil sportif", "Sports advice", "Спортивные товары", "الاستشارة الرياضية"],
				topic: ["Conseil sportif · 1", "Sports advice · 1", "Спортивные товары · 1", "الاستشارة الرياضية · 1"],
				prompt: ["Un cycliste roule sous la pluie. Comment comparez-vous deux vestes ?", "How do you compare rain jackets for a cyclist?", "Как сравните две куртки для езды в дождь?", "كيف تقارن سترتين لدراج في المطر؟"],
				hint: ["Demandez le contexte d’usage avant de choisir.", "Ask about usage before choosing.", "Уточните условия использования до выбора.", "اسأل عن ظروف الاستخدام قبل الاختيار."],
				example: "Je demande la durée des trajets et le rythme. Je compare la protection annoncée et la ventilation puis je propose un essai en position de conduite."
			},
			{
				id: "case-sales-kid",
				lesson: ["Conseil sportif", "Sports advice", "Спортивные товары", "الاستشارة الرياضية"],
				topic: ["Conseil sportif · 2", "Sports advice · 2", "Спортивные товары · 2", "الاستشارة الرياضية · 2"],
				prompt: ["Un parent veut acheter une raquette pour son enfant. Que demandez-vous ?", "A parent wants a child’s racket. What do you ask?", "Родитель выбирает ракетку ребёнку. Что уточните?", "يريد أب مضرباً لطفله. ماذا تسأل؟"],
				hint: ["Demandez le contexte d’usage avant de choisir.", "Ask about usage before choosing.", "Уточните условия использования до выбора.", "اسأل عن ظروف الاستخدام قبل الاختيار."],
				example: "Je demande la taille de l’enfant, sa pratique et ce qu’il utilise déjà. Si possible, je lui fais essayer la prise en main."
			},
			{
				id: "case-sales-travel",
				lesson: ["Conseil sportif", "Sports advice", "Спортивные товары", "الاستشارة الرياضية"],
				topic: ["Conseil sportif · 3", "Sports advice · 3", "Спортивные товары · 3", "الاستشارة الرياضية · 3"],
				prompt: ["Une cliente voyage avec peu de place. Quel critère illustrez-vous ?", "A customer travels light. What feature do you demonstrate?", "У покупательницы мало места в багаже. Что покажете?", "المساحة في حقيبة الزبونة محدودة. ماذا تعرض؟"],
				hint: ["Demandez le contexte d’usage avant de choisir.", "Ask about usage before choosing.", "Уточните условия использования до выбора.", "اسأل عن ظروف الاستخدام قبل الاختيار."],
				example: "Je montre le produit plié à côté d’un objet courant. Je vérifie les dimensions de son sac plutôt que de me fier au seul poids."
			},
			{
				id: "case-sales-trial",
				lesson: ["Conseil sportif", "Sports advice", "Спортивные товары", "الاستشارة الرياضية"],
				topic: ["Conseil sportif · 4", "Sports advice · 4", "Спортивные товары · 4", "الاستشارة الرياضية · 4"],
				prompt: ["Le client ne pratique ce sport qu’une fois. Comment le conseiller ?", "The customer will try a sport once. What do you suggest?", "Клиент хочет попробовать спорт один раз. Что предложите?", "سيجرّب العميل الرياضة مرة واحدة. ماذا تقترح؟"],
				hint: ["Demandez le contexte d’usage avant de choisir.", "Ask about usage before choosing.", "Уточните условия использования до выбора.", "اسأل عن ظروف الاستخدام قبل الاختيار."],
				example: "Je vérifie si une location existe pour cette activité. Sinon, je compare une option simple à un achat plus spécialisé en expliquant le coût d’usage."
			},
			{
				id: "case-sales-notice",
				lesson: ["Retrait en magasin", "Store pickup", "Самовывоз", "الاستلام من المتجر"],
				topic: ["Retrait en magasin · 1", "Store pickup · 1", "Самовывоз · 1", "الاستلام من المتجر · 1"],
				prompt: ["Le client arrive avant le message de retrait. Que vérifiez-vous ?", "A shopper arrives before pickup notification. What do you check?", "Клиент пришёл до уведомления. Что проверите?", "وصل العميل قبل إشعار الاستلام. ماذا تتحقق منه؟"],
				hint: ["Séparez commande, préparation et remise.", "Separate ordering, picking and handover.", "Различайте заказ, сборку и выдачу.", "فرّق بين الطلب والتجهيز والتسليم."],
				example: "Je consulte l’état de préparation avec la référence. Si le colis est encore en cours, je demande un délai à l’équipe avant de proposer d’attendre."
			},
			{
				id: "case-sales-split",
				lesson: ["Retrait en magasin", "Store pickup", "Самовывоз", "الاستلام من المتجر"],
				topic: ["Retrait en magasin · 2", "Store pickup · 2", "Самовывоз · 2", "الاستلام من المتجر · 2"],
				prompt: ["Une commande est prête à moitié. Quelles options présentez-vous ?", "Half an order is ready. What options do you present?", "Готова половина заказа. Какие варианты предложите?", "نصف الطلب جاهز. ما الخيارات؟"],
				hint: ["Séparez commande, préparation et remise.", "Separate ordering, picking and handover.", "Различайте заказ, сборку и выдачу.", "فرّق بين الطلب والتجهيز والتسليم."],
				example: "Je vérifie si le retrait partiel est possible et si le client souhaite revenir. Je précise le statut de chaque article restant."
			},
			{
				id: "case-sales-colour",
				lesson: ["Retrait en magasin", "Store pickup", "Самовывоз", "الاستلام من المتجر"],
				topic: ["Retrait en magasin · 3", "Store pickup · 3", "Самовывоз · 3", "الاستلام من المتجر · 3"],
				prompt: ["La couleur remise diffère de la photo. Comment vérifiez-vous ?", "The colour differs from the photo. What do you verify?", "Цвет отличается от фото. Как проверите?", "اللون مختلف عن الصورة. ماذا تتحقق منه؟"],
				hint: ["Séparez commande, préparation et remise.", "Separate ordering, picking and handover.", "Различайте заказ, сборку и выдачу.", "فرّق بين الطلب والتجهيز والتسليم."],
				example: "Je compare le code couleur sur l’étiquette au détail de commande. Si les codes correspondent, je montre les alternatives disponibles au client."
			},
			{
				id: "case-sales-branch",
				lesson: ["Retrait en magasin", "Store pickup", "Самовывоз", "الاستلام من المتجر"],
				topic: ["Retrait en magasin · 4", "Store pickup · 4", "Самовывоз · 4", "الاستلام من المتجر · 4"],
				prompt: ["Le client s’est trompé de magasin. Comment évitez-vous un trajet inutile ?", "A shopper visited the wrong branch. How do you prevent another wasted trip?", "Клиент пришёл не в тот магазин. Как избежать лишней поездки?", "جاء العميل إلى فرع خاطئ. كيف تتجنب رحلة أخرى؟"],
				hint: ["Séparez commande, préparation et remise.", "Separate ordering, picking and handover.", "Различайте заказ, сборку и выдачу.", "فرّق بين الطلب والتجهيز والتسليم."],
				example: "Je confirme l’adresse et les horaires du point choisi. Je vérifie avec ce magasin que le colis est prêt avant d’orienter le client."
			},
			{
				id: "case-sales-sizes",
				lesson: ["Vie du rayon", "Department operations", "Работа отдела", "إدارة القسم"],
				topic: ["Vie du rayon · 1", "Department operations · 1", "Работа отдела · 1", "إدارة القسم · 1"],
				prompt: ["Une taille manque chaque samedi. Comment anticiper ?", "One size runs out every Saturday. How do you plan ahead?", "Размер заканчивается каждую субботу. Что сделаете?", "ينفد مقاس كل سبت. كيف تستعد؟"],
				hint: ["Proposez une observation et un indicateur simple.", "Suggest an observation and a simple measure.", "Предложите наблюдение и показатель.", "اقترح ملاحظة ومؤشراً بسيطاً."],
				example: "Je compare les ventes et les ruptures par taille sur plusieurs semaines. Je propose un réassort avant le week-end puis je mesure la durée de rupture."
			},
			{
				id: "case-sales-sign",
				lesson: ["Vie du rayon", "Department operations", "Работа отдела", "إدارة القسم"],
				topic: ["Vie du rayon · 2", "Department operations · 2", "Работа отдела · 2", "إدارة القسم · 2"],
				prompt: ["Les clients confondent deux prix voisins. Que changez-vous ?", "Shoppers confuse adjacent prices. What do you change?", "Покупатели путают соседние ценники. Что измените?", "يخلط الزبائن بين سعرين متجاورين. ماذا تغيّر؟"],
				hint: ["Proposez une observation et un indicateur simple.", "Suggest an observation and a simple measure.", "Предложите наблюдение и показатель.", "اقترح ملاحظة ومؤشراً بسيطاً."],
				example: "Je replace chaque étiquette devant la bonne référence et je contrôle la lecture depuis l’allée. Je vérifie ensuite si les mêmes questions reviennent."
			},
			{
				id: "case-sales-returns",
				lesson: ["Vie du rayon", "Department operations", "Работа отдела", "إدارة القسم"],
				topic: ["Vie du rayon · 3", "Department operations · 3", "Работа отдела · 3", "إدارة القسم · 3"],
				prompt: ["Un modèle revient souvent trop petit. Que remontez-vous ?", "One model is often returned as too small. What do you report?", "Модель часто возвращают из-за размера. Что сообщите?", "يتكرر إرجاع موديل لصغر مقاسه. ماذا تبلغ؟"],
				hint: ["Proposez une observation et un indicateur simple.", "Suggest an observation and a simple measure.", "Предложите наблюдение и показатель.", "اقترح ملاحظة ومؤشراً بسيطاً."],
				example: "Je rapporte les retours par taille au nombre de ventes et je partage les commentaires anonymisés. Je propose de tester un conseil d’essayage plus précis."
			},
			{
				id: "case-sales-display",
				lesson: ["Vie du rayon", "Department operations", "Работа отдела", "إدارة القسم"],
				topic: ["Vie du rayon · 4", "Department operations · 4", "Работа отдела · 4", "إدارة القسم · 4"],
				prompt: ["Une nouvelle présentation attire sans vendre. Comment l’évaluer ?", "A new display draws attention but no sales. How do you assess it?", "Витрина привлекает внимание без продаж. Как оцените?", "العرض يجذب النظر دون مبيعات. كيف تقيّمه؟"],
				hint: ["Proposez une observation et un indicateur simple.", "Suggest an observation and a simple measure.", "Предложите наблюдение и показатель.", "اقترح ملاحظة ومؤشراً بسيطاً."],
				example: "Je vérifie les tailles disponibles et j’écoute les objections au moment de l’essai. Je change un élément à la fois sur deux périodes comparables."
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
			{
				id: "case-logistics-pack",
				lesson: ["Contrôle de commande", "Order checks", "Контроль заказа", "تدقيق الطلب"],
				topic: ["Contrôle de commande · 1", "Order checks · 1", "Контроль заказа · 1", "تدقيق الطلب · 1"],
				prompt: ["Douze bouteilles sont demandées, le scanner compte des packs. Que vérifiez-vous ?", "Twelve bottles ordered, scanner counts packs. What do you check?", "Нужно 12 бутылок, сканер считает упаковки. Что проверите?", "طُلبت 12 زجاجة والماسح يعدّ العبوات. ماذا تراجع؟"],
				hint: ["Comparez document, produit et saisie.", "Compare paperwork, product and entry.", "Сопоставьте документ, товар и запись.", "قارن المستند والمنتج والسجل."],
				example: "Je vérifie le nombre de bouteilles par pack et l’unité du terminal. Avec six par pack, je confirme deux packs et douze bouteilles."
			},
			{
				id: "case-logistics-same",
				lesson: ["Contrôle de commande", "Order checks", "Контроль заказа", "تدقيق الطلب"],
				topic: ["Contrôle de commande · 2", "Order checks · 2", "Контроль заказа · 2", "تدقيق الطلب · 2"],
				prompt: ["Deux références ne diffèrent que par le parfum. Comment contrôlez-vous ?", "Two items differ only in scent. How do you check?", "Два артикула различаются только ароматом. Как сверите?", "منتجان يختلفان بالرائحة فقط. كيف تتحقق؟"],
				hint: ["Comparez document, produit et saisie.", "Compare paperwork, product and entry.", "Сопоставьте документ, товар и запись.", "قارن المستند والمنتج والسجل."],
				example: "Je lis la variante sur le bon et je compare le code complet. Je garde les références dans des bacs distincts pendant le contrôle."
			},
			{
				id: "case-logistics-short",
				lesson: ["Contrôle de commande", "Order checks", "Контроль заказа", "تدقيق الطلب"],
				topic: ["Contrôle de commande · 3", "Order checks · 3", "Контроль заказа · 3", "تدقيق الطلب · 3"],
				prompt: ["Il reste sept unités pour une demande de neuf. Que saisissez-vous ?", "Seven units remain for an order of nine. What do you enter?", "Есть семь единиц из девяти. Что внесёте?", "تتوفر سبع قطع من تسع. ماذا تسجّل؟"],
				hint: ["Comparez document, produit et saisie.", "Compare paperwork, product and entry.", "Сопоставьте документ, товар и запись.", "قارن المستند والمنتج والسجل."],
				example: "Je confirme les sept unités effectivement préparées et je signale les deux manquantes. Je vérifie si un réapprovisionnement est prévu."
			},
			{
				id: "case-logistics-double",
				lesson: ["Contrôle de commande", "Order checks", "Контроль заказа", "تدقيق الطلب"],
				topic: ["Contrôle de commande · 4", "Order checks · 4", "Контроль заказа · 4", "تدقيق الطلب · 4"],
				prompt: ["Deux bons portent le même numéro. Que faites-vous avant de préparer ?", "Two slips share a number. What do you do before picking?", "Два документа с одним номером. Что делать до сборки?", "مستندان بالرقم نفسه. ماذا تفعل قبل التجهيز؟"],
				hint: ["Comparez document, produit et saisie.", "Compare paperwork, product and entry.", "Сопоставьте документ, товар и запись.", "قارن المستند والمنتج والسجل."],
				example: "Je compare les versions et l’état de préparation dans le système. Je fais identifier le bon valide avant de lancer une seconde préparation."
			},
			{
				id: "case-logistics-address",
				lesson: ["Expédition", "Dispatch", "Отправка", "الشحن"],
				topic: ["Expédition · 1", "Dispatch · 1", "Отправка · 1", "الشحن · 1"],
				prompt: ["L’étiquette et le bon indiquent deux magasins différents. Quelle décision prenez-vous ?", "Label and slip name different stores. What do you decide?", "На ярлыке и в накладной разные магазины. Ваше решение?", "المتجر على الملصق يختلف عن المستند. ماذا تقرر؟"],
				hint: ["Expliquez ce qui autorise la validation finale.", "Explain when final validation is appropriate.", "Укажите условие подтверждения отправки.", "اشرح متى يمكن تأكيد الشحن."],
				example: "Je suspends la validation et je compare les identifiants de destination avec le planning du quai. Je fais remplacer l’étiquette incorrecte après confirmation."
			},
			{
				id: "case-logistics-partial",
				lesson: ["Expédition", "Dispatch", "Отправка", "الشحن"],
				topic: ["Expédition · 2", "Dispatch · 2", "Отправка · 2", "الشحن · 2"],
				prompt: ["Un magasin accepte une expédition partielle. Comment suivez-vous le solde ?", "A store accepts partial dispatch. How do you track the balance?", "Магазин согласен на частичную поставку. Как учтёте остаток?", "يقبل المتجر شحنة جزئية. كيف تتابع الباقي؟"],
				hint: ["Expliquez ce qui autorise la validation finale.", "Explain when final validation is appropriate.", "Укажите условие подтверждения отправки.", "اشرح متى يمكن تأكيد الشحن."],
				example: "Je rattache le reliquat à la commande initiale et je note les quantités parties. Je transmets la prochaine échéance au magasin."
			},
			{
				id: "case-logistics-late",
				lesson: ["Expédition", "Dispatch", "Отправка", "الشحن"],
				topic: ["Expédition · 3", "Dispatch · 3", "Отправка · 3", "الشحن · 3"],
				prompt: ["Un camion est annoncé en retard de deux heures. Que réorganisez-vous ?", "A truck is two hours late. What do you reorganize?", "Грузовик опаздывает на два часа. Что перестроите?", "الشاحنة متأخرة ساعتين. ماذا تعيد تنظيمه؟"],
				hint: ["Expliquez ce qui autorise la validation finale.", "Explain when final validation is appropriate.", "Укажите условие подтверждения отправки.", "اشرح متى يمكن تأكيد الشحن."],
				example: "Je préviens le responsable du quai, je vérifie les autres créneaux et je propose d’avancer une commande prête sans bloquer la zone."
			},
			{
				id: "case-logistics-stability",
				lesson: ["Expédition", "Dispatch", "Отправка", "الشحن"],
				topic: ["Expédition · 4", "Dispatch · 4", "Отправка · 4", "الشحن · 4"],
				prompt: ["Un support paraît instable juste avant validation. Comment réagissez-vous ?", "A load looks unstable before sign-off. What do you do?", "Перед подтверждением груз выглядит неустойчиво. Как поступите?", "الحمولة تبدو غير مستقرة قبل الاعتماد. كيف تتصرف؟"],
				hint: ["Expliquez ce qui autorise la validation finale.", "Explain when final validation is appropriate.", "Укажите условие подтверждения отправки.", "اشرح متى يمكن تأكيد الشحن."],
				example: "Je bloque la validation et je préviens le responsable habilité. Je ne reprends le dossier qu’après le contrôle prévu sur le site."
			},
			{
				id: "case-logistics-error",
				lesson: ["Amélioration continue", "Continuous improvement", "Улучшение процесса", "التحسين المستمر"],
				topic: ["Amélioration continue · 1", "Continuous improvement · 1", "Улучшение процесса · 1", "التحسين المستمر · 1"],
				prompt: ["Sur 500 lignes, dix sont erronées. Quel taux annoncez-vous ?", "Ten of 500 lines are wrong. What rate do you report?", "Из 500 строк ошибочны десять. Какова доля?", "عشرة أسطر خاطئة من 500. ما النسبة؟"],
				hint: ["Comparez deux périodes équivalentes.", "Compare equivalent periods.", "Сравните сопоставимые периоды.", "قارن فترتين متماثلتين."],
				example: "Dix divisé par cinq cents donne 2 %. Je précise que le calcul porte sur les lignes et non sur les commandes complètes."
			},
			{
				id: "case-logistics-walk",
				lesson: ["Amélioration continue", "Continuous improvement", "Улучшение процесса", "التحسين المستمر"],
				topic: ["Amélioration continue · 2", "Continuous improvement · 2", "Улучшение процесса · 2", "التحسين المستمر · 2"],
				prompt: ["Comment mesurer le bénéfice d’un nouvel emplacement ?", "How do you measure a new storage location’s benefit?", "Как оценить эффект смены ячейки?", "كيف تقيس فائدة تغيير موقع التخزين؟"],
				hint: ["Comparez deux périodes équivalentes.", "Compare equivalent periods.", "Сравните сопоставимые периоды.", "قارن فترتين متماثلتين."],
				example: "Je mesure les déplacements par ligne avant et après le changement sur des commandes similaires. Je contrôle que les erreurs n’augmentent pas."
			},
			{
				id: "case-logistics-repeat",
				lesson: ["Amélioration continue", "Continuous improvement", "Улучшение процесса", "التحسين المستمر"],
				topic: ["Amélioration continue · 3", "Continuous improvement · 3", "Улучшение процесса · 3", "التحسين المستمر · 3"],
				prompt: ["Les écarts se concentrent sur une seule heure. Quelle hypothèse testez-vous ?", "Discrepancies cluster in one hour. What do you test?", "Расхождения возникают в один и тот же час. Что проверите?", "تتركز الفروق في ساعة واحدة. ماذا تختبر؟"],
				hint: ["Comparez deux périodes équivalentes.", "Compare equivalent periods.", "Сравните сопоставимые периоды.", "قارن فترتين متماثلتين."],
				example: "Je compare cette heure au planning de relève et aux arrivées. Je rapporte les écarts au volume traité avant d’incriminer un créneau."
			},
			{
				id: "case-logistics-brief",
				lesson: ["Amélioration continue", "Continuous improvement", "Улучшение процесса", "التحسين المستمر"],
				topic: ["Amélioration continue · 4", "Continuous improvement · 4", "Улучшение процесса · 4", "التحسين المستمر · 4"],
				prompt: ["Comment résumer une journée difficile au chef d’équipe ?", "How do you summarize a difficult shift for the team lead?", "Как подведёте итоги сложной смены для руководителя?", "كيف تلخّص وردية صعبة للمشرف؟"],
				hint: ["Comparez deux périodes équivalentes.", "Compare equivalent periods.", "Сравните сопоставимые периоды.", "قارن فترتين متماثلتين."],
				example: "Je présente le volume prévu et réalisé, les lignes encore ouvertes et le principal obstacle. Je propose une action à tester dès la prochaine relève."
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
			{
				id: "case-front-split",
				lesson: ["Réservations complexes", "Complex bookings", "Сложные брони", "حجوزات معقدة"],
				topic: ["Réservations complexes · 1", "Complex bookings · 1", "Сложные брони · 1", "حجوزات معقدة · 1"],
				prompt: ["Deux nuits sont sous deux réservations. Comment éviter un changement de chambre ?", "Two nights have separate bookings. How can you avoid a room move?", "Как избежать смены номера при двух отдельных бронях?", "ليلتان بحجزين منفصلين. كيف تتجنب تغيير الغرفة؟"],
				hint: ["Clarifiez les engagements avant toute modification.", "Clarify commitments before changes.", "Уточните обязательства до изменений.", "وضّح الالتزامات قبل التعديل."],
				example: "Je vérifie la catégorie et la disponibilité sur les deux nuits. Si la même chambre convient, je relie les dossiers et je préviens l’équipe d’étage."
			},
			{
				id: "case-front-beds",
				lesson: ["Réservations complexes", "Complex bookings", "Сложные брони", "حجوزات معقدة"],
				topic: ["Réservations complexes · 2", "Complex bookings · 2", "Сложные брони · 2", "حجوزات معقدة · 2"],
				prompt: ["La confirmation indique un lit double au lieu de deux lits. Que proposez-vous ?", "The booking says one double instead of twin beds. What do you offer?", "Вместо двух кроватей указана одна двуспальная. Ваши действия?", "الحجز لسرير مزدوج بدل سريرين. ماذا تقترح؟"],
				hint: ["Clarifiez les engagements avant toute modification.", "Clarify commitments before changes.", "Уточните обязательства до изменений.", "وضّح الالتزامات قبل التعديل."],
				example: "Je vérifie la demande initiale et les chambres libres. Je présente les solutions possibles avec leur tarif avant de modifier l’attribution."
			},
			{
				id: "case-front-party",
				lesson: ["Réservations complexes", "Complex bookings", "Сложные брони", "حجوزات معقدة"],
				topic: ["Réservations complexes · 3", "Complex bookings · 3", "Сложные брони · 3", "حجوزات معقدة · 3"],
				prompt: ["Une troisième personne rejoint une réservation pour deux. Que contrôlez-vous ?", "A third guest joins a booking for two. What do you check?", "К двум гостям присоединяется третий. Что проверите?", "ينضم ضيف ثالث إلى حجز لشخصين. ماذا تراجع؟"],
				hint: ["Clarifiez les engagements avant toute modification.", "Clarify commitments before changes.", "Уточните обязательства до изменений.", "وضّح الالتزامات قبل التعديل."],
				example: "Je consulte la capacité de la chambre et les options disponibles. Je confirme le prix total avec le client avant d’enregistrer le changement."
			},
			{
				id: "case-front-agency",
				lesson: ["Réservations complexes", "Complex bookings", "Сложные брони", "حجوزات معقدة"],
				topic: ["Réservations complexes · 4", "Complex bookings · 4", "Сложные брони · 4", "حجوزات معقدة · 4"],
				prompt: ["Le tarif de l’agence diffère de votre écran. Que dites-vous ?", "The agency rate differs from your screen. What do you say?", "Цена агентства отличается от вашей. Что скажете?", "سعر الوكالة يختلف عن شاشتك. ماذا تقول؟"],
				hint: ["Clarifiez les engagements avant toute modification.", "Clarify commitments before changes.", "Уточните обязательства до изменений.", "وضّح الالتزامات قبل التعديل."],
				example: "Comparons les dates, les prestations incluses et la confirmation de l’agence. Je contacte ensuite notre service de réservation pour clarifier l’écart."
			},
			{
				id: "case-front-linen",
				lesson: ["Coordination hôtel", "Hotel coordination", "Службы отеля", "تنسيق الفندق"],
				topic: ["Coordination hôtel · 1", "Hotel coordination · 1", "Службы отеля · 1", "تنسيق الفندق · 1"],
				prompt: ["Des serviettes manquent après le ménage. Comment assurez-vous le suivi ?", "Towels are missing after cleaning. How do you follow up?", "После уборки нет полотенец. Как проконтролируете доставку?", "المناشف ناقصة بعد التنظيف. كيف تتابع؟"],
				hint: ["Identifiez le bon service et fermez la boucle.", "Choose the right team and confirm resolution.", "Назовите исполнителя и проверьте результат.", "حدّد القسم وتأكد من الحل."],
				example: "Je confirme la quantité demandée et je préviens l’étage. Je demande une confirmation de livraison avant de clore la demande."
			},
			{
				id: "case-front-meeting",
				lesson: ["Coordination hôtel", "Hotel coordination", "Службы отеля", "تنسيق الفندق"],
				topic: ["Coordination hôtel · 2", "Hotel coordination · 2", "Службы отеля · 2", "تنسيق الفندق · 2"],
				prompt: ["Une salle de réunion est encore occupée. Que proposez-vous au groupe suivant ?", "A meeting room is still occupied. What do you offer the next group?", "Переговорная ещё занята. Что предложите следующей группе?", "قاعة الاجتماع مشغولة. ماذا تقترح للمجموعة التالية؟"],
				hint: ["Identifiez le bon service et fermez la boucle.", "Choose the right team and confirm resolution.", "Назовите исполнителя и проверьте результат.", "حدّد القسم وتأكد من الحل."],
				example: "Je vérifie l’heure prévue de libération et je cherche une salle de capacité équivalente. Je confirme aussi la présence du matériel demandé."
			},
			{
				id: "case-front-wake",
				lesson: ["Coordination hôtel", "Hotel coordination", "Службы отеля", "تنسيق الفندق"],
				topic: ["Coordination hôtel · 3", "Hotel coordination · 3", "Службы отеля · 3", "تنسيق الفندق · 3"],
				prompt: ["Un client demande un réveil à 4 h 30. Comment évitez-vous une erreur de date ?", "A guest requests a 4:30 wake-up call. How do you avoid a date error?", "Гость просит разбудить в 4:30. Как не перепутать дату?", "طلب نزيل إيقاظه في الرابعة والنصف. كيف تتجنب خطأ التاريخ؟"],
				hint: ["Identifiez le bon service et fermez la boucle.", "Choose the right team and confirm resolution.", "Назовите исполнителя и проверьте результат.", "حدّد القسم وتأكد من الحل."],
				example: "Je répète le jour et l’heure avec le client, puis je vérifie l’enregistrement dans le système de réveil avant la relève."
			},
			{
				id: "case-front-move",
				lesson: ["Coordination hôtel", "Hotel coordination", "Службы отеля", "تنسيق الفندق"],
				topic: ["Coordination hôtel · 4", "Hotel coordination · 4", "Службы отеля · 4", "تنسيق الفندق · 4"],
				prompt: ["Un client change de chambre. Qui doit le savoir ?", "A guest changes rooms. Who needs to know?", "Гость меняет номер. Кого уведомите?", "انتقل نزيل لغرفة أخرى. من يجب إبلاغه؟"],
				hint: ["Identifiez le bon service et fermez la boucle.", "Choose the right team and confirm resolution.", "Назовите исполнителя и проверьте результат.", "حدّد القسم وتأكد من الحل."],
				example: "Je mets à jour l’attribution dans le dossier et je préviens les services concernés. Je vérifie le transfert des demandes en attente."
			},
			{
				id: "case-front-view",
				lesson: ["Relation client", "Guest relations", "Диалог с гостем", "علاقة النزلاء"],
				topic: ["Relation client · 1", "Guest relations · 1", "Диалог с гостем · 1", "علاقة النزلاء · 1"],
				prompt: ["La vue demandée est indisponible. Comment annoncer la nouvelle ?", "The requested view is unavailable. How do you explain it?", "Номера с желаемым видом нет. Как сообщите?", "الإطلالة المطلوبة غير متاحة. كيف تخبر الضيف؟"],
				hint: ["Donnez une phrase concrète et une solution réaliste.", "Give exact wording and a realistic option.", "Приведите реплику и реалистичный вариант.", "قدّم عبارة وحلاً واقعياً."],
				example: "Je vois votre préférence pour la cour. Cette orientation est complète ce soir. Souhaitez-vous que je vérifie une possibilité de changement demain ?"
			},
			{
				id: "case-front-cancel",
				lesson: ["Relation client", "Guest relations", "Диалог с гостем", "علاقة النزلاء"],
				topic: ["Relation client · 2", "Guest relations · 2", "Диалог с гостем · 2", "علاقة النزلاء · 2"],
				prompt: ["Un client veut annuler seulement la dernière nuit. Que clarifiez-vous ?", "A guest wants to cancel only the last night. What do you clarify?", "Гость хочет отменить последнюю ночь. Что уточните?", "يريد النزيل إلغاء الليلة الأخيرة فقط. ماذا تستوضح؟"],
				hint: ["Donnez une phrase concrète et une solution réaliste.", "Give exact wording and a realistic option.", "Приведите реплику и реалистичный вариант.", "قدّم عبارة وحلاً واقعياً."],
				example: "Confirmez-moi votre nouvelle date de départ. Je vérifie les conditions du tarif et je vous indique le montant révisé avant toute modification."
			},
			{
				id: "case-front-parking",
				lesson: ["Relation client", "Guest relations", "Диалог с гостем", "علاقة النزلاء"],
				topic: ["Relation client · 3", "Guest relations · 3", "Диалог с гостем · 3", "علاقة النزلاء · 3"],
				prompt: ["Le parking est complet. Comment renseignez-vous un arrivant ?", "The car park is full. How do you help an arriving guest?", "Парковка заполнена. Как сориентируете гостя?", "الموقف ممتلئ. كيف ترشد الضيف القادم؟"],
				hint: ["Donnez une phrase concrète et une solution réaliste.", "Give exact wording and a realistic option.", "Приведите реплику и реалистичный вариант.", "قدّم عبارة وحلاً واقعياً."],
				example: "Notre parking est complet. Je peux vérifier les horaires et le tarif du parking voisin et vous indiquer le trajet depuis l’hôtel."
			},
			{
				id: "case-front-language",
				lesson: ["Relation client", "Guest relations", "Диалог с гостем", "علاقة النزلاء"],
				topic: ["Relation client · 4", "Guest relations · 4", "Диалог с гостем · 4", "علاقة النزلاء · 4"],
				prompt: ["Comment expliquer le départ à un voyageur qui parle peu français ?", "How do you explain checkout to a guest with limited French?", "Как объяснить выезд гостю со слабым французским?", "كيف تشرح المغادرة لضيف لا يتقن الفرنسية؟"],
				hint: ["Donnez une phrase concrète et une solution réaliste.", "Give exact wording and a realistic option.", "Приведите реплику и реалистичный вариант.", "قدّم عبارة وحلاً واقعياً."],
				example: "Je montre l’heure de départ par écrit et j’indique où rendre la clé. Je propose une explication dans une autre langue si cela lui convient."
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
			{
				id: "case-dining-seat",
				lesson: ["Accueil en salle", "Dining room welcome", "Встреча в зале", "استقبال الضيوف"],
				topic: ["Accueil en salle · 1", "Dining room welcome · 1", "Встреча в зале · 1", "استقبال الضيوف · 1"],
				prompt: ["Un couple demande une table calme près de la fenêtre. Un seul critère est possible. Que dites-vous ?", "A couple wants a quiet window seat. Only one is possible. What do you say?", "Пара хочет тихий стол у окна. Выполнимо одно условие. Что скажете?", "يريد زوجان طاولة هادئة قرب النافذة ولا يمكن الجمع بينهما. ماذا تقول؟"],
				hint: ["Proposez un choix précis et demandez confirmation.", "Offer a specific choice and confirm.", "Предложите конкретный вариант и уточните согласие.", "اعرض خياراً محدداً واطلب التأكيد."],
				example: "J’ai une table près de la fenêtre dans la partie animée et une autre au calme côté jardin. Quelle préférence souhaitez-vous privilégier ?"
			},
			{
				id: "case-dining-late",
				lesson: ["Accueil en salle", "Dining room welcome", "Встреча в зале", "استقبال الضيوف"],
				topic: ["Accueil en salle · 2", "Dining room welcome · 2", "Встреча в зале · 2", "استقبال الضيوف · 2"],
				prompt: ["La moitié du groupe est en retard. Comment lancez-vous le service ?", "Half the group is late. How do you begin service?", "Половина группы опаздывает. Как начнёте обслуживание?", "تأخر نصف المجموعة. كيف تبدأ الخدمة؟"],
				hint: ["Proposez un choix précis et demandez confirmation.", "Offer a specific choice and confirm.", "Предложите конкретный вариант и уточните согласие.", "اعرض خياراً محدداً واطلب التأكيد."],
				example: "Souhaitez-vous commander les boissons en attendant les autres convives ? Je peux aussi vous présenter la carte dès maintenant et revenir pour les plats."
			},
			{
				id: "case-dining-birthday",
				lesson: ["Accueil en salle", "Dining room welcome", "Встреча в зале", "استقبال الضيوف"],
				topic: ["Accueil en salle · 3", "Dining room welcome · 3", "Встреча в зале · 3", "استقبال الضيوف · 3"],
				prompt: ["Un anniversaire doit rester secret. Comment coordonnez-vous le dessert ?", "A birthday is a surprise. How do you coordinate dessert?", "Как согласуете подачу десерта для сюрприза на день рождения?", "عيد الميلاد مفاجأة. كيف تنسق تقديم الحلوى؟"],
				hint: ["Proposez un choix précis et demandez confirmation.", "Offer a specific choice and confirm.", "Предложите конкретный вариант и уточните согласие.", "اعرض خياراً محدداً واطلب التأكيد."],
				example: "Je conviens discrètement d’un signal avec la personne qui organise la surprise. Je confirme le moment avec la cuisine et le collègue chargé de la table."
			},
			{
				id: "case-dining-terrace",
				lesson: ["Accueil en salle", "Dining room welcome", "Встреча в зале", "استقبال الضيوف"],
				topic: ["Accueil en salle · 4", "Dining room welcome · 4", "Встреча в зале · 4", "استقبال الضيوف · 4"],
				prompt: ["La pluie oblige plusieurs tables à rentrer. Comment organisez-vous le transfert ?", "Rain forces several tables indoors. How do you organize the move?", "Из-за дождя несколько столов переходят внутрь. Как организуете пересадку?", "أجبر المطر الضيوف على الدخول. كيف تنظم الانتقال؟"],
				hint: ["Proposez un choix précis et demandez confirmation.", "Offer a specific choice and confirm.", "Предложите конкретный вариант и уточните согласие.", "اعرض خياراً محدداً واطلب التأكيد."],
				example: "Je vérifie les places intérieures avec le responsable de salle. Je note la correspondance entre les tables pour que les commandes suivent chaque groupe."
			},
			{
				id: "case-dining-local",
				lesson: ["Présentation de la carte", "Explaining the menu", "Знакомство с меню", "شرح القائمة"],
				topic: ["Présentation de la carte · 1", "Explaining the menu · 1", "Знакомство с меню · 1", "شرح القائمة · 1"],
				prompt: ["Comment présenter une spécialité régionale à un visiteur ?", "How do you introduce a regional speciality to a visitor?", "Как познакомите туриста с местным блюдом?", "كيف تقدم طبقاً محلياً لزائر؟"],
				hint: ["Décrivez le plat sans inventer d’ingrédient ni de prix.", "Describe the dish without guessing ingredients or price.", "Опишите блюдо, не выдумывая состав и цену.", "صف الطبق دون تخمين المكونات أو السعر."],
				example: "Je décris d’abord les ingrédients principaux et la texture avec des mots simples. Je précise ensuite ce qui distingue la préparation de la maison."
			},
			{
				id: "case-dining-side",
				lesson: ["Présentation de la carte", "Explaining the menu", "Знакомство с меню", "شرح القائمة"],
				topic: ["Présentation de la carte · 2", "Explaining the menu · 2", "Знакомство с меню · 2", "شرح القائمة · 2"],
				prompt: ["La garniture peut-elle être remplacée ? Comment répondez-vous ?", "A guest asks to swap the side dish. How do you reply?", "Гость хочет заменить гарнир. Как ответите?", "يريد الضيف تغيير الطبق الجانبي. كيف ترد؟"],
				hint: ["Décrivez le plat sans inventer d’ingrédient ni de prix.", "Describe the dish without guessing ingredients or price.", "Опишите блюдо, не выдумывая состав и цену.", "صف الطبق دون تخمين المكونات أو السعر."],
				example: "Je demande à la cuisine quelles garnitures sont disponibles. Je vous confirme aussi le supplément éventuel avant de valider le changement."
			},
			{
				id: "case-dining-set",
				lesson: ["Présentation de la carte", "Explaining the menu", "Знакомство с меню", "شرح القائمة"],
				topic: ["Présentation de la carte · 3", "Explaining the menu · 3", "Знакомство с меню · 3", "شرح القائمة · 3"],
				prompt: ["Comment comparer un menu fixe et la carte pour deux personnes ?", "How do you compare a set menu and à la carte for two?", "Как сравнить комплексное меню и отдельные блюда на двоих?", "كيف تقارن قائمة ثابتة وطلبات منفصلة لشخصين؟"],
				hint: ["Décrivez le plat sans inventer d’ingrédient ni de prix.", "Describe the dish without guessing ingredients or price.", "Опишите блюдо, не выдумывая состав и цену.", "صف الطبق دون تخمين المكونات أو السعر."],
				example: "Je reprends les plats que vous souhaitez vraiment commander. Je calcule le total des deux options en distinguant les boissons et les suppléments."
			},
			{
				id: "case-dining-portion",
				lesson: ["Présentation de la carte", "Explaining the menu", "Знакомство с меню", "شرح القائمة"],
				topic: ["Présentation de la carte · 4", "Explaining the menu · 4", "Знакомство с меню · 4", "شرح القائمة · 4"],
				prompt: ["Deux clients souhaitent partager une entrée. Que précisez-vous ?", "Two guests want to share a starter. What do you clarify?", "Двое хотят разделить закуску. Что уточните?", "يريد ضيفان مشاركة مقبلات. ماذا توضّح؟"],
				hint: ["Décrivez le plat sans inventer d’ingrédient ni de prix.", "Describe the dish without guessing ingredients or price.", "Опишите блюдо, не выдумывая состав и цену.", "صف الطبق دون تخمين المكونات أو السعر."],
				example: "Je décris la taille de la portion et le nombre de pièces. Je vérifie si la cuisine peut présenter l’entrée sur deux assiettes."
			},
			{
				id: "case-dining-terminal",
				lesson: ["Encaissement et suivi", "Payment and follow-up", "Оплата и обратная связь", "الدفع والمتابعة"],
				topic: ["Encaissement et suivi · 1", "Payment and follow-up · 1", "Оплата и обратная связь · 1", "الدفع والمتابعة · 1"],
				prompt: ["Le terminal ne confirme pas le paiement. Que faites-vous avant de recommencer ?", "The terminal gives no confirmation. What do you check before retrying?", "Терминал не подтвердил оплату. Что проверите перед повтором?", "لم يؤكد الجهاز الدفع. ماذا تفحص قبل الإعادة؟"],
				hint: ["Expliquez comment éviter une erreur et informer le client.", "Explain how you avoid errors and keep the guest informed.", "Объясните, как избежать ошибки и сообщить результат.", "اشرح كيف تتجنب الخطأ وتبلغ الضيف."],
				example: "Je vérifie l’état de la transaction avec le responsable avant de demander un nouveau paiement. J’explique au client que ce contrôle évite un doublon."
			},
			{
				id: "case-dining-voucher",
				lesson: ["Encaissement et suivi", "Payment and follow-up", "Оплата и обратная связь", "الدفع والمتابعة"],
				topic: ["Encaissement et suivi · 2", "Payment and follow-up · 2", "Оплата и обратная связь · 2", "الدفع والمتابعة · 2"],
				prompt: ["Un bon cadeau couvre une partie de la note. Que confirmez-vous ?", "A voucher covers part of the bill. What do you confirm?", "Сертификат покрывает часть счёта. Что уточните?", "تغطي قسيمة جزءاً من الحساب. ماذا تؤكد؟"],
				hint: ["Expliquez comment éviter une erreur et informer le client.", "Explain how you avoid errors and keep the guest informed.", "Объясните, как избежать ошибки и сообщить результат.", "اشرح كيف تتجنب الخطأ وتبلغ الضيف."],
				example: "Je vérifie les conditions du bon puis j’annonce le montant déduit et le solde. Je confirme avec le client le moyen de régler la différence."
			},
			{
				id: "case-dining-mix",
				lesson: ["Encaissement et suivi", "Payment and follow-up", "Оплата и обратная связь", "الدفع والمتابعة"],
				topic: ["Encaissement et suivi · 3", "Payment and follow-up · 3", "Оплата и обратная связь · 3", "الدفع والمتابعة · 3"],
				prompt: ["Deux tables ont échangé leurs additions. Comment réparez-vous l’erreur ?", "Two tables received each other’s bills. How do you fix it?", "Двум столам перепутали счета. Как исправите?", "تبادلت طاولتان الفاتورتين بالخطأ. كيف تصحح ذلك؟"],
				hint: ["Expliquez comment éviter une erreur et informer le client.", "Explain how you avoid errors and keep the guest informed.", "Объясните, как избежать ошибки и сообщить результат.", "اشرح كيف تتجنب الخطأ وتبلغ الضيف."],
				example: "Je récupère les deux notes et je vérifie les commandes avec chaque table séparément. Si un règlement a déjà eu lieu, je fais intervenir le responsable."
			},
			{
				id: "case-dining-repeat",
				lesson: ["Encaissement et suivi", "Payment and follow-up", "Оплата и обратная связь", "الدفع والمتابعة"],
				topic: ["Encaissement et suivi · 4", "Payment and follow-up · 4", "Оплата и обратная связь · 4", "الدفع والمتابعة · 4"],
				prompt: ["Plusieurs clients signalent une attente au paiement. Quelle solution testez-vous ?", "Guests repeatedly report payment delays. What would you test?", "Гости жалуются на ожидание оплаты. Что попробуете изменить?", "يتكرر التأخر عند الدفع. أي حل تختبر؟"],
				hint: ["Expliquez comment éviter une erreur et informer le client.", "Explain how you avoid errors and keep the guest informed.", "Объясните, как избежать ошибки и сообщить результат.", "اشرح كيف تتجنب الخطأ وتبلغ الضيف."],
				example: "Je mesure le délai entre la demande de note et le règlement. Je propose de répartir les terminaux par zone pendant un service puis de comparer les temps."
			},
		]
	},
	{
		id: "qa",
		name: ["Test logiciel · QA", "Software testing · QA", "Тестирование · QA", "اختبار البرمجيات · QA"],
		guide: "https://www.onisep.fr/ressources/univers-metier/metiers/testeur-testeuse-en-informatique",
		questions: [
			{
				id: "qa-bug",
				topic: ["Diagnostic · 1", "Diagnosis · 1", "Диагностика · 1", "التشخيص · 1"],
				lesson: ["Diagnostic", "Diagnosis", "Диагностика", "التشخيص"],
				prompt: ["Comment documenter un panier qui se vide après connexion ?", "How do you report a cart clearing on login?", "Как опишете исчезновение корзины после входа?", "كيف توثّق اختفاء السلة عند الدخول؟"],
				hint: ["Précisez la version et un cas témoin.", "Include the version and a control case.", "Назовите версию и контрольный сценарий.", "حدّد الإصدار وحالة للمقارنة."],
				example: "Je note la version, ajoute un article en mode invité et me connecte à un compte de test vide. J’indique que le panier attendu contient un article et que le panier obtenu est vide. Je joins une capture sans données personnelles.",
				theory: ["Un défaut reproductible relie un état initial, une action et un écart entre résultat attendu et observé. La gravité décrit l’impact, la priorité indique quand agir.", "A reproducible bug links initial state, action and expected versus actual results. Severity is impact, priority is urgency.", "Для воспроизведения нужны исходное состояние, действие, ожидаемый и фактический результат. Серьёзность описывает ущерб, приоритет определяет срочность исправления.", "يتطلب تكرار الخلل حالة أولية وإجراءً ونتيجة متوقعة وفعلية. الشدة تصف الأثر والأولوية تحدد الاستعجال."]
			},
			{
				id: "qa-priority",
				topic: ["Diagnostic · 2", "Diagnosis · 2", "Диагностика · 2", "التشخيص · 2"],
				lesson: ["Diagnostic", "Diagnosis", "Диагностика", "التشخيص"],
				prompt: ["Une faute en page d’accueil peut-elle passer avant un plantage rare ?", "Can a homepage typo take priority over a rare crash?", "Когда опечатка на главной важнее редкого сбоя?", "هل يمكن أن يسبق خطأ نصي إصلاح عطل نادر؟"],
				hint: ["Précisez la version et un cas témoin.", "Include the version and a control case.", "Назовите версию и контрольный сценарий.", "حدّد الإصدار وحالة للمقارنة."],
				example: "Si la faute change un prix public et que le plantage concerne une fonction interne avec solution de secours, je propose de corriger le prix en premier. Je documente séparément la gravité du plantage.",
			},
			{
				id: "qa-intermittent",
				topic: ["Diagnostic · 3", "Diagnosis · 3", "Диагностика · 3", "التشخيص · 3"],
				lesson: ["Diagnostic", "Diagnosis", "Диагностика", "التشخيص"],
				prompt: ["Un défaut apparaît seulement sur un téléphone. Que comparez-vous ?", "A bug appears on one phone. What do you compare?", "Дефект виден на одном телефоне. Что сравните?", "يظهر الخلل على هاتف واحد. ماذا تقارن؟"],
				hint: ["Précisez la version et un cas témoin.", "Include the version and a control case.", "Назовите версию и контрольный сценарий.", "حدّد الإصدار وحالة للمقارنة."],
				example: "Je garde le même compte et la même version. Je change un paramètre à la fois, par exemple la taille de police, puis je vérifie si le défaut suit ce réglage.",
			},
			{
				id: "qa-range",
				topic: ["Régression · 1", "Regression · 1", "Регрессия · 1", "اختبار الانحدار · 1"],
				lesson: ["Régression", "Regression", "Регрессия", "اختبار الانحدار"],
				prompt: ["Un champ accepte de 2 à 30 caractères inclus. Quels tests choisissez-vous ?", "A field accepts 2 to 30 characters inclusive. What do you test?", "Поле принимает от 2 до 30 символов. Какие границы проверите?", "الحقل يقبل من حرفين إلى 30 حرفاً. ماذا تختبر؟"],
				hint: ["Donnez une entrée et un résultat observable.", "Give an input and observable outcome.", "Приведите входные данные и наблюдаемый результат.", "اذكر مدخلاً ونتيجة يمكن ملاحظتها."],
				example: "Je teste 1, 2, 3 puis 29, 30 et 31 caractères. Seuls 1 et 31 doivent échouer parmi ces longueurs. Je clarifie ensuite le traitement des espaces.",
				theory: ["Le retest confirme une correction. La non-régression couvre aussi les fonctions voisines qui pourraient avoir changé.", "Retesting checks the fix. Regression testing also covers related flows that might have broken.", "Повторная проверка подтверждает исправление. Регрессионное тестирование охватывает и связанные сценарии, которые могли сломаться.", "تتحقق إعادة الاختبار من الإصلاح ويشمل اختبار الانحدار المسارات المرتبطة التي قد تتأثر."]
			},
			{
				id: "qa-fix",
				topic: ["Régression · 2", "Regression · 2", "Регрессия · 2", "اختبار الانحدار · 2"],
				lesson: ["Régression", "Regression", "Регрессия", "اختبار الانحدار"],
				prompt: ["Le panier est réparé. Quels parcours voisins rejouez-vous ?", "The cart is fixed. Which related flows do you retest?", "Корзину исправили. Какие смежные сценарии проверите?", "أُصلحت السلة. ما المسارات المجاورة التي تختبرها؟"],
				hint: ["Donnez une entrée et un résultat observable.", "Give an input and observable outcome.", "Приведите входные данные и наблюдаемый результат.", "اذكر مدخلاً ونتيجة يمكن ملاحظتها."],
				example: "Je rejoue le cas initial, puis je teste un compte qui possède déjà des articles. Je vérifie la règle de fusion, les quantités et le total après reconnexion.",
			},
			{
				id: "qa-release",
				topic: ["Régression · 3", "Regression · 3", "Регрессия · 3", "اختبار الانحدار · 3"],
				lesson: ["Régression", "Regression", "Регрессия", "اختبار الانحدار"],
				prompt: ["Vous avez vingt minutes avant livraison. Que testez-vous ?", "You have twenty minutes before release. What do you test?", "До выпуска двадцать минут. Что проверите?", "تبقّت عشرون دقيقة للإصدار. ماذا تختبر؟"],
				hint: ["Donnez une entrée et un résultat observable.", "Give an input and observable outcome.", "Приведите входные данные и наблюдаемый результат.", "اذكر مدخلاً ونتيجة يمكن ملاحظتها."],
				example: "Je couvre le parcours d’achat et la zone modifiée sur les plateformes principales. Je signale les risques non vérifiés au responsable de livraison au lieu de déclarer une couverture complète.",
			},
		]
	},
	{
		id: "analytics",
		name: ["Analyse de données", "Data analysis", "Аналитика данных", "تحليل البيانات"],
		guide: "https://www.apec.fr/tous-nos-metiers/informatique/data-analyst.html/",
		questions: [
			{
				id: "analytics-conversion",
				topic: ["Mesures · 1", "Metrics · 1", "Метрики · 1", "المقاييس · 1"],
				lesson: ["Mesures", "Metrics", "Метрики", "المقاييس"],
				prompt: ["Sur 2 000 visiteurs, 80 achètent. Comment présenter ce chiffre ?", "80 of 2,000 visitors buy. How do you present it?", "Из 2000 посетителей купили 80. Как представите результат?", "اشترى 80 من 2000 زائر. كيف تعرض النتيجة؟"],
				hint: ["Montrez votre calcul et nommez la période.", "Show your calculation and time window.", "Покажите расчёт и период.", "اعرض الحساب والفترة."],
				example: "Sur la semaine, 80 acheteurs distincts divisés par 2 000 visiteurs distincts donnent 4 %. Je vérifie que les deux groupes utilisent la même définition de visiteur.",
				theory: ["Une proportion dépend du dénominateur. Un passage de 4 % à 5 % représente un point de pourcentage et une hausse relative de 25 %.", "A proportion depends on its denominator. From 4% to 5% is one percentage point and a relative increase of 25%.", "Доля зависит от знаменателя. Рост с 4% до 5% составляет один процентный пункт или 25% относительно начального значения.", "تعتمد النسبة على المقام. الارتفاع من 4٪ إلى 5٪ يعني نقطة مئوية واحدة وزيادة نسبية 25٪."]
			},
			{
				id: "analytics-growth",
				topic: ["Mesures · 2", "Metrics · 2", "Метрики · 2", "المقاييس · 2"],
				lesson: ["Mesures", "Metrics", "Метрики", "المقاييس"],
				prompt: ["Les ventes passent de 120 à 150. Quelle est la progression ?", "Sales go from 120 to 150. What is the growth?", "Продажи выросли со 120 до 150. Какой прирост?", "ارتفعت المبيعات من 120 إلى 150. ما النمو؟"],
				hint: ["Montrez votre calcul et nommez la période.", "Show your calculation and time window.", "Покажите расчёт и период.", "اعرض الحساب والفترة."],
				example: "La différence est de 30 ventes. Je divise 30 par 120 pour obtenir 25 % de croissance, puis je vérifie que les deux périodes ont la même durée.",
			},
			{
				id: "analytics-weighted",
				topic: ["Mesures · 3", "Metrics · 3", "Метрики · 3", "المقاييس · 3"],
				lesson: ["Mesures", "Metrics", "Метрики", "المقاييس"],
				prompt: ["Deux canaux réalisent 1 vente sur 10 et 9 sur 990. Quel taux global ?", "Two channels convert 1 of 10 and 9 of 990. Overall rate?", "Два канала дали 1 из 10 и 9 из 990. Какова общая конверсия?", "قناتان حققتا 1 من 10 و9 من 990. ما النسبة الكلية؟"],
				hint: ["Montrez votre calcul et nommez la période.", "Show your calculation and time window.", "Покажите расчёт и период.", "اعرض الحساب والفترة."],
				example: "Je totalise dix ventes sur mille visites, soit 1 %. Faire la moyenne simple des deux pourcentages donnerait trop de poids au petit canal.",
			},
			{
				id: "analytics-dup",
				topic: ["Qualité des données · 1", "Data quality · 1", "Качество данных · 1", "جودة البيانات · 1"],
				lesson: ["Qualité des données", "Data quality", "Качество данных", "جودة البيانات"],
				prompt: ["Comment distinguer un doublon de deux achats légitimes ?", "How do you distinguish duplicates from repeat purchases?", "Как отличите дубликат от повторной покупки?", "كيف تميّز التكرار الخاطئ عن شراء جديد؟"],
				hint: ["Nommez un contrôle et la décision qu’il protège.", "Name a check and the decision it protects.", "Назовите проверку и решение, которое от неё зависит.", "اذكر فحصاً والقرار الذي يعتمد عليه."],
				example: "Je recherche l’identifiant de transaction et sa provenance. Deux achats du même montant par une personne ne suffisent pas à prouver un doublon.",
				theory: ["Chaque ligne doit représenter une unité définie. Une commande peut contenir plusieurs articles. Compter les lignes produit comme des commandes gonfle le volume.", "Define what one row represents. An order may have several items. Counting item rows as orders inflates volume.", "Сначала определите единицу строки. В одном заказе бывает несколько товаров. Подсчёт строк товаров вместо заказов завысит результат.", "حدّد ما يمثله كل صف. قد يتضمن الطلب عدة منتجات، وعدّ صفوفها كطلبات يضخّم النتيجة."]
			},
			{
				id: "analytics-season",
				topic: ["Qualité des données · 2", "Data quality · 2", "Качество данных · 2", "جودة البيانات · 2"],
				lesson: ["Qualité des données", "Data quality", "Качество данных", "جودة البيانات"],
				prompt: ["Le trafic baisse chaque lundi. Faut-il alerter ?", "Traffic drops every Monday. Should you alert?", "По понедельникам трафик падает. Нужна ли тревога?", "تنخفض الزيارات كل اثنين. هل تنبّه الفريق؟"],
				hint: ["Nommez un contrôle et la décision qu’il protège.", "Name a check and the decision it protects.", "Назовите проверку и решение, которое от неё зависит.", "اذكر فحصاً والقرار الذي يعتمد عليه."],
				example: "Je compare ce lundi aux lundis précédents à heure égale. Je vérifie les jours fériés et la collecte avant de conclure à une baisse inhabituelle.",
			},
			{
				id: "analytics-chart",
				topic: ["Qualité des données · 3", "Data quality · 3", "Качество данных · 3", "جودة البيانات · 3"],
				lesson: ["Qualité des données", "Data quality", "Качество данных", "جودة البيانات"],
				prompt: ["Quel graphique pour expliquer la répartition des retards par région ?", "Which chart would you use for delays by region?", "Как покажете распределение опозданий по регионам?", "أي رسم يوضح التأخير حسب المنطقة؟"],
				hint: ["Nommez un contrôle et la décision qu’il protège.", "Name a check and the decision it protects.", "Назовите проверку и решение, которое от неё зависит.", "اذكر فحصاً والقرار الذي يعتمد عليه."],
				example: "Pour comparer la fréquence, je montre des barres de taux de retard avec le volume de chaque région. Pour la durée, je présenterais plutôt la médiane et un percentile élevé.",
			},
		]
	},
	{
		id: "helpdesk",
		name: ["Support informatique", "IT support", "Техподдержка", "الدعم التقني"],
		guide: "https://www.onisep.fr/ressources/univers-metier/metiers/technicien-technicienne-de-maintenance-en-informatique",
		questions: [
			{
				id: "helpdesk-slow",
				topic: ["Premier contact · 1", "First contact · 1", "Первое обращение · 1", "التواصل الأول · 1"],
				lesson: ["Premier contact", "First contact", "Первое обращение", "التواصل الأول"],
				prompt: ["Un utilisateur dit seulement « tout est lent ». Que demandez-vous ?", "A user says everything is slow. What do you ask?", "Пользователь говорит «всё тормозит». Что уточните?", "يقول المستخدم إن كل شيء بطيء. ماذا تسأل؟"],
				hint: ["Reformulez le problème et confirmez son périmètre.", "Restate the issue and check its scope.", "Перефразируйте проблему и определите масштаб.", "أعد صياغة المشكلة وحدّد نطاقها."],
				example: "Quelle action vous prend plus de temps que d’habitude ? Depuis quand ? Je vérifie si le problème touche une application, le poste entier ou plusieurs collègues.",
				theory: ["Un incident perturbe un service existant. Une demande de service porte sur un besoin nouveau. La priorité combine le nombre de personnes touchées et l’urgence métier.", "An incident disrupts an existing service. A request asks for something new. Priority considers scope and business urgency.", "Инцидент нарушает работу существующей услуги. Запрос связан с новой потребностью. Приоритет зависит от масштаба и срочности для бизнеса.", "الحادث يعطل خدمة قائمة والطلب يعبّر عن حاجة جديدة. تعتمد الأولوية على نطاق التأثير والاستعجال."]
			},
			{
				id: "helpdesk-request",
				topic: ["Premier contact · 2", "First contact · 2", "Первое обращение · 2", "التواصل الأول · 2"],
				lesson: ["Premier contact", "First contact", "Первое обращение", "التواصل الأول"],
				prompt: ["Un nouvel arrivant veut une application. Incident ou demande ?", "A new hire needs an app. Incident or request?", "Новичку нужна программа. Инцидент или запрос?", "موظف جديد يحتاج تطبيقاً. حادث أم طلب؟"],
				hint: ["Reformulez le problème et confirmez son périmètre.", "Restate the issue and check its scope.", "Перефразируйте проблему и определите масштаб.", "أعد صياغة المشكلة وحدّد نطاقها."],
				example: "Si l’application n’était pas encore prévue sur son poste, je traite une demande d’installation. Si elle fonctionnait hier et ne démarre plus, je recherche un incident.",
			},
			{
				id: "helpdesk-urgent",
				topic: ["Premier contact · 3", "First contact · 3", "Первое обращение · 3", "التواصل الأول · 3"],
				lesson: ["Premier contact", "First contact", "Первое обращение", "التواصل الأول"],
				prompt: ["Une imprimante de caisse et un écran de salle tombent en panne. Que priorisez-vous ?", "A till printer and meeting display fail. Which comes first?", "Сломались кассовый принтер и экран переговорной. Что важнее?", "تعطلت طابعة الصندوق وشاشة الاجتماع. أيهما أولاً؟"],
				hint: ["Reformulez le problème et confirmez son périmètre.", "Restate the issue and check its scope.", "Перефразируйте проблему и определите масштаб.", "أعد صياغة المشكلة وحدّد نطاقها."],
				example: "Je demande si les ventes sont bloquées et s’il existe une autre caisse. Je vérifie aussi l’heure de la réunion avant de fixer la priorité et de prévenir les deux équipes.",
			},
			{
				id: "helpdesk-printer",
				topic: ["Suivi du ticket · 1", "Ticket follow-up · 1", "Ведение заявки · 1", "متابعة التذكرة · 1"],
				lesson: ["Suivi du ticket", "Ticket follow-up", "Ведение заявки", "متابعة التذكرة"],
				prompt: ["Une autre imprimante fonctionne. Peut-on clore le ticket ?", "Another printer works. Can you close the ticket?", "Другой принтер работает. Можно закрыть заявку?", "تعمل طابعة أخرى. هل تغلق التذكرة؟"],
				hint: ["Distinguez le rétablissement du diagnostic.", "Separate recovery from diagnosis.", "Разделите восстановление и поиск причины.", "افصل استعادة الخدمة عن التشخيص."],
				example: "Je confirme que la personne peut imprimer en attendant. Je garde une action de suivi pour l’imprimante initiale et je précise qui la prend en charge.",
				theory: ["Un contournement rétablit l’usage, mais la cause peut rester inconnue. Documentez les essais, leurs résultats et la prochaine action avant le transfert.", "A workaround restores use while the cause may remain unknown. Document attempts, outcomes and next steps before handover.", "Обходной путь возвращает работоспособность, но причина может остаться неизвестной. Перед передачей запишите проверки, результаты и следующий шаг.", "الحل المؤقت يعيد الخدمة وقد يبقى السبب مجهولاً. وثّق المحاولات والنتائج والخطوة التالية قبل التحويل."]
			},
			{
				id: "helpdesk-escalate",
				topic: ["Suivi du ticket · 2", "Ticket follow-up · 2", "Ведение заявки · 2", "متابعة التذكرة · 2"],
				lesson: ["Suivi du ticket", "Ticket follow-up", "Ведение заявки", "متابعة التذكرة"],
				prompt: ["Que transmettez-vous au niveau deux ?", "What do you hand over to second-line support?", "Что передадите второй линии поддержки?", "ماذا ترسل إلى الدعم من المستوى الثاني؟"],
				hint: ["Distinguez le rétablissement du diagnostic.", "Separate recovery from diagnosis.", "Разделите восстановление и поиск причины.", "افصل استعادة الخدمة عن التشخيص."],
				example: "Je fournis l’impact, la version, l’heure, les étapes et les résultats des contrôles déjà faits. Je joins uniquement les captures nécessaires, sans données personnelles.",
			},
			{
				id: "helpdesk-close",
				topic: ["Suivi du ticket · 3", "Ticket follow-up · 3", "Ведение заявки · 3", "متابعة التذكرة · 3"],
				lesson: ["Suivi du ticket", "Ticket follow-up", "Ведение заявки", "متابعة التذكرة"],
				prompt: ["Comment valider la résolution avec une personne peu technique ?", "How do you confirm a fix with a nontechnical user?", "Как проверить решение с нетехническим пользователем?", "كيف تتأكد من الحل مع مستخدم غير تقني؟"],
				hint: ["Distinguez le rétablissement du diagnostic.", "Separate recovery from diagnosis.", "Разделите восстановление и поиск причины.", "افصل استعادة الخدمة عن التشخيص."],
				example: "Je demande à la personne de refaire son opération habituelle et de me dire ce qu’elle voit. Je résume la solution dans ses mots et j’explique comment nous recontacter.",
			},
		]
	},
	{
		id: "accounting",
		name: ["Comptabilité", "Accounting", "Бухгалтерия", "المحاسبة"],
		guide: "https://kiosque.onisep.fr/ressources/univers-metier/metiers/comptable",
		questions: [
			{
				id: "accounting-quantity",
				topic: ["Contrôle des achats · 1", "Checking purchases · 1", "Проверка закупок · 1", "مراجعة المشتريات · 1"],
				lesson: ["Contrôle des achats", "Checking purchases", "Проверка закупок", "مراجعة المشتريات"],
				prompt: ["On facture 50 unités mais le dépôt en confirme 47. Comment procédez-vous ?", "You are billed for 50 units but the warehouse confirms 47. What next?", "В счёте 50 единиц, склад подтвердил 47. Что сделаете?", "الفاتورة تضم 50 وحدة والمخزن يؤكد 47. ماذا تفعل؟"],
				hint: ["Nommez la pièce à vérifier et la personne à contacter.", "Name the document and contact.", "Назовите документ и того, кто уточнит расхождение.", "حدّد المستند والشخص المعني."],
				example: "Je vérifie si une deuxième livraison est prévue. Je signale les trois unités en attente aux achats et je demande une facture rectifiée si la livraison est définitive.",
				theory: ["Le bon de commande indique ce qui a été commandé, le bon de réception ce qui a été livré et la facture ce qui est demandé en paiement. Comparez les lignes avant les totaux.", "The order lists what was requested, the receipt what arrived and the invoice what is billed. Compare lines before totals.", "Заказ показывает, что заказали, акт приёмки показывает, что получили, а счёт показывает, за что нужно заплатить. Сначала сверьте позиции, затем итог.", "يوضح الطلب ما طُلب ومحضر الاستلام ما وصل والفاتورة ما يُطلب دفعه. قارن البنود قبل المجاميع."]
			},
			{
				id: "accounting-duplicate",
				topic: ["Contrôle des achats · 2", "Checking purchases · 2", "Проверка закупок · 2", "مراجعة المشتريات · 2"],
				lesson: ["Contrôle des achats", "Checking purchases", "Проверка закупок", "مراجعة المشتريات"],
				prompt: ["Deux factures du même montant sont-elles forcément des doublons ?", "Are two invoices for the same amount necessarily duplicates?", "Одинаковая сумма означает дубликат счёта?", "هل تساوي مبلغ فاتورتين يعني أنهما مكررتان؟"],
				hint: ["Nommez la pièce à vérifier et la personne à contacter.", "Name the document and contact.", "Назовите документ и того, кто уточнит расхождение.", "حدّد المستند والشخص المعني."],
				example: "Je compare le fournisseur, le numéro de facture, la période et la commande. Deux abonnements mensuels peuvent avoir le même prix pour des mois différents.",
			},
			{
				id: "accounting-discount",
				topic: ["Contrôle des achats · 3", "Checking purchases · 3", "Проверка закупок · 3", "مراجعة المشتريات · 3"],
				lesson: ["Contrôle des achats", "Checking purchases", "Проверка закупок", "مراجعة المشتريات"],
				prompt: ["Une remise de 5 % manque sur 800 € hors taxes. Que signalez-vous ?", "A 5% discount is missing on €800 before tax. What do you report?", "На 800 евро до налогов забыли скидку 5 %. Что сообщите?", "لم يطبق خصم 5٪ على 800 يورو قبل الضريبة. ماذا تبلغ؟"],
				hint: ["Nommez la pièce à vérifier et la personne à contacter.", "Name the document and contact.", "Назовите документ и того, кто уточнит расхождение.", "حدّد المستند والشخص المعني."],
				example: "La remise prévue est de 40 euros. Je transmets aux achats le devis signé et le montant attendu de 760 euros hors taxes.",
			},
			{
				id: "accounting-transfer",
				topic: ["Rapprochement bancaire · 1", "Bank reconciliation · 1", "Банковская сверка · 1", "التسوية البنكية · 1"],
				lesson: ["Rapprochement bancaire", "Bank reconciliation", "Банковская сверка", "التسوية البنكية"],
				prompt: ["Un virement du 31 apparaît le 2 du mois suivant. Comment le suivez-vous ?", "A transfer from the 31st appears on the 2nd. How do you track it?", "Перевод от 31-го виден в выписке 2-го. Как его отследить?", "ظهر تحويل يوم 31 في الثاني من الشهر التالي. كيف تتابعه؟"],
				hint: ["Expliquez comment confirmer votre hypothèse.", "Explain how you would verify your hypothesis.", "Объясните, как проверите предположение.", "اشرح كيف تتحقق من فرضيتك."],
				example: "Je note la référence parmi les opérations en attente et je contrôle le montant sur le relevé suivant avant de solder l’écart.",
				theory: ["Le rapprochement compare les mouvements du relevé bancaire et ceux du compte en comptabilité. Un décalage de date peut expliquer un écart sans écriture manquante.", "Reconcile bank statement movements with ledger entries. Timing alone can explain a difference.", "При сверке сравнивают операции из выписки и учётной системы. Разница дат может объяснить расхождение даже при наличии всех записей.", "قارن حركات كشف البنك بقيود الدفتر. قد يفسر اختلاف التواريخ الفارق رغم اكتمال القيود."]
			},
			{
				id: "accounting-batch",
				topic: ["Rapprochement bancaire · 2", "Bank reconciliation · 2", "Банковская сверка · 2", "التسوية البنكية · 2"],
				lesson: ["Rapprochement bancaire", "Bank reconciliation", "Банковская сверка", "التسوية البنكية"],
				prompt: ["Un client verse 450 € sans référence. Deux factures de 200 et 250 € sont ouvertes. Que faites-vous ?", "A customer sends €450 without a reference. €200 and €250 are due. What do you do?", "Пришло 450 евро без назначения. Открыты счета на 200 и 250. Ваши действия?", "وصل 450 يورو بلا مرجع مع فاتورتين بمبلغ 200 و250. ماذا تفعل؟"],
				hint: ["Expliquez comment confirmer votre hypothèse.", "Explain how you would verify your hypothesis.", "Объясните, как проверите предположение.", "اشرح كيف تتحقق من فرضيتك."],
				example: "La somme correspond mais je demande le détail du règlement au client. Je rapproche les deux factures après confirmation.",
			},
			{
				id: "accounting-fee",
				topic: ["Rapprochement bancaire · 3", "Bank reconciliation · 3", "Банковская сверка · 3", "التسوية البنكية · 3"],
				lesson: ["Rapprochement bancaire", "Bank reconciliation", "Банковская сверка", "التسوية البنكية"],
				prompt: ["Comment expliquer un écart mensuel récurrent de 12 € ?", "How would you investigate a recurring €12 monthly difference?", "Как выясните причину ежемесячной разницы в 12 евро?", "كيف تبحث عن سبب فرق شهري قدره 12 يورو؟"],
				hint: ["Expliquez comment confirmer votre hypothèse.", "Explain how you would verify your hypothesis.", "Объясните, как проверите предположение.", "اشرح كيف تتحقق من فرضيتك."],
				example: "Je cherche un libellé récurrent sur trois relevés. Si le tarif bancaire confirme des frais, je vérifie leur enregistrement avec le responsable comptable.",
			},
		]
	},
	{
		id: "hr-admin",
		name: ["Administration RH", "HR administration", "Кадровое администрирование", "إدارة شؤون الموظفين"],
		guide: "https://www.onisep.fr/ressources/univers-metier/metiers/assistant-assistante-en-rh-ressources-humaines",
		questions: [
			{
				id: "hr-admin-arrival",
				topic: ["Accueil des recrues · 1", "Onboarding · 1", "Выход на работу · 1", "استقبال الموظفين · 1"],
				lesson: ["Accueil des recrues", "Onboarding", "Выход на работу", "استقبال الموظفين"],
				prompt: ["Trois personnes arrivent lundi dans deux équipes. Comment préparez-vous leur accueil ?", "Three people join two teams on Monday. How do you prepare?", "В понедельник в две команды выходят три человека. Как подготовитесь?", "ينضم ثلاثة أشخاص إلى فريقين يوم الاثنين. كيف تستعد؟"],
				hint: ["Indiquez qui confirme que tout est prêt.", "Say who confirms readiness.", "Скажите, кто подтвердит готовность.", "حدّد من يؤكد الجاهزية."],
				example: "Je confirme les horaires avec chaque responsable. Vendredi, je vérifie les postes et les badges puis j’envoie à chacun le nom de sa personne d’accueil.",
				theory: ["Un plan d’intégration attribue chaque tâche à une personne avec une échéance et un moyen de confirmer sa réalisation. Distinguez les prérequis du premier jour du suivi de la première semaine.", "An onboarding plan assigns each task an owner, deadline and completion check. Separate day-one needs from week-one follow-up.", "В плане адаптации у каждой задачи есть ответственный, срок и способ проверки. Разделите подготовку к первому дню и итоги первой недели.", "حدّد لكل مهمة مسؤولًا وموعدًا وطريقة للتحقق. افصل متطلبات اليوم الأول عن متابعة الأسبوع الأول."]
			},
			{
				id: "hr-admin-absent",
				topic: ["Accueil des recrues · 2", "Onboarding · 2", "Выход на работу · 2", "استقبال الموظفين · 2"],
				lesson: ["Accueil des recrues", "Onboarding", "Выход на работу", "استقبال الموظفين"],
				prompt: ["Le tuteur est absent le premier matin. Quelle solution proposez-vous ?", "The mentor is away on the first morning. What do you propose?", "Наставник отсутствует в первое утро. Что предложите?", "غاب المشرف في الصباح الأول. ما الحل؟"],
				hint: ["Indiquez qui confirme que tout est prêt.", "Say who confirms readiness.", "Скажите, кто подтвердит готовность.", "حدّد من يؤكد الجاهزية."],
				example: "Je demande au responsable de désigner un relais. Je présente cette personne à la recrue et je fixe un nouveau rendez-vous avec le tuteur.",
			},
			{
				id: "hr-admin-week",
				topic: ["Accueil des recrues · 3", "Onboarding · 3", "Выход на работу · 3", "استقبال الموظفين · 3"],
				lesson: ["Accueil des recrues", "Onboarding", "Выход на работу", "استقبال الموظفين"],
				prompt: ["Comment savoir après une semaine si l’intégration se passe bien ?", "How do you assess onboarding after a week?", "Как через неделю оцените адаптацию?", "كيف تقيّم الاندماج بعد أسبوع؟"],
				hint: ["Indiquez qui confirme que tout est prêt.", "Say who confirms readiness.", "Скажите, кто подтвердит готовность.", "حدّد من يؤكد الجاهزية."],
				example: "Je demande à la recrue de décrire sa première mission et de nommer son interlocuteur en cas de difficulté. Nous fixons une action pour chaque blocage.",
			},
			{
				id: "hr-admin-attendance",
				topic: ["Suivi des formations · 1", "Training records · 1", "Учёт обучения · 1", "متابعة التدريب · 1"],
				lesson: ["Suivi des formations", "Training records", "Учёт обучения", "متابعة التدريب"],
				prompt: ["Sur 20 inscrits, 15 étaient présents. Comment présentez-vous le bilan ?", "15 out of 20 registrants attended. How do you report this?", "Пришли 15 из 20 записанных. Как представите результат?", "حضر 15 من أصل 20 مسجلًا. كيف تعرض النتيجة؟"],
				hint: ["Précisez la source et la date du bilan.", "Give the source and reporting date.", "Уточните источник и дату отчёта.", "اذكر المصدر وتاريخ التقرير."],
				example: "Selon la feuille de présence du mardi, le taux de présence est de 75 %. Je propose une autre session aux cinq absents.",
				theory: ["Une inscription, une présence et une compétence acquise sont trois indicateurs différents. Précisez le groupe et la période quand vous communiquez un taux.", "Registration, attendance and skill acquisition are distinct measures. Specify the group and period for any rate.", "Регистрация, посещение и освоение навыка измеряются отдельно. Укажите группу и период для каждого показателя.", "التسجيل والحضور واكتساب المهارة مؤشرات مختلفة. حدّد المجموعة والفترة عند عرض النسبة."]
			},
			{
				id: "hr-admin-missing",
				topic: ["Suivi des formations · 2", "Training records · 2", "Учёт обучения · 2", "متابعة التدريب · 2"],
				lesson: ["Suivi des formations", "Training records", "Учёт обучения", "متابعة التدريب"],
				prompt: ["Une personne dit avoir participé mais sa signature manque. Comment vérifier ?", "Someone reports attending but their signature is missing. How do you check?", "Сотрудник был на занятии, но подписи нет. Как проверите?", "يؤكد موظف حضوره لكن توقيعه غائب. كيف تتحقق؟"],
				hint: ["Précisez la source et la date du bilan.", "Give the source and reporting date.", "Уточните источник и дату отчёта.", "اذكر المصدر وتاريخ التقرير."],
				example: "Je garde le statut à confirmer et je contacte le formateur. Je mets le tableau à jour dès réception du justificatif.",
			},
			{
				id: "hr-admin-impact",
				topic: ["Suivi des formations · 3", "Training records · 3", "Учёт обучения · 3", "متابعة التدريب · 3"],
				lesson: ["Suivi des formations", "Training records", "Учёт обучения", "متابعة التدريب"],
				prompt: ["Comment mesurer l’utilité d’une formation à un nouvel outil ?", "How do you measure whether training on a new tool helped?", "Как оцените пользу обучения новому инструменту?", "كيف تقيس فائدة التدريب على أداة جديدة؟"],
				hint: ["Précisez la source et la date du bilan.", "Give the source and reporting date.", "Уточните источник и дату отчёта.", "اذكر المصدر وتاريخ التقرير."],
				example: "Je propose la même tâche avant la formation et deux semaines après. Je compare le nombre de personnes qui la terminent sans aide.",
			},
		]
	},
	{
		id: "community",
		name: ["Gestion de communauté", "Community management", "Работа с сообществом", "إدارة المجتمعات الرقمية"],
		guide: "https://www.onisep.fr/ressources/univers-metier/metiers/community-manager-animateur-animatrice-de-communaute-en-ligne",
		questions: [
			{
				id: "community-delay",
				topic: ["Modération · 1", "Moderation · 1", "Модерация · 1", "الإشراف · 1"],
				lesson: ["Modération", "Moderation", "Модерация", "الإشراف"],
				prompt: ["Un client publie trois fois que son colis tarde. Que répondez-vous ?", "A customer posts three times about a late parcel. How do you reply?", "Клиент трижды написал о задержке посылки. Как ответите?", "كرر عميل شكواه من تأخر الطرد ثلاث مرات. كيف ترد؟"],
				hint: ["Formulez votre première réponse.", "Give your opening reply.", "Сформулируйте первую реплику.", "صغ ردك الأول."],
				example: "Je comprends votre inquiétude. Pour vérifier le suivi, pouvez-vous transmettre votre référence au service client via le formulaire privé ? Je regroupe ensuite les demandes dans un seul dossier.",
				theory: ["Une critique du service, une demande individuelle et une violation de la charte appellent des réponses différentes. Traitez publiquement les informations utiles à tous et réservez les détails personnels au canal prévu.", "Service criticism, a personal request and a rules violation need different responses. Share useful facts publicly and keep individual details in the designated channel.", "Отзыв, личный запрос и нарушение правил требуют разных действий. Общую информацию публикуйте открыто, детали обращения обсуждайте в специальном канале.", "يختلف التعامل مع النقد والطلب الفردي ومخالفة القواعد. انشر المعلومات العامة وخصّص قناة مناسبة للتفاصيل الشخصية."]
			},
			{
				id: "community-rumour",
				topic: ["Modération · 2", "Moderation · 2", "Модерация · 2", "الإشراف · 2"],
				lesson: ["Modération", "Moderation", "Модерация", "الإشراف"],
				prompt: ["Une date de lancement non confirmée circule. Comment intervenez-vous ?", "An unconfirmed launch date is circulating. How do you respond?", "В сети обсуждают неподтверждённую дату запуска. Что скажете?", "ينتشر موعد إطلاق غير مؤكد. كيف تتدخل؟"],
				hint: ["Formulez votre première réponse.", "Give your opening reply.", "Сформулируйте первую реплику.", "صغ ردك الأول."],
				example: "Aucune date n’a encore été annoncée. Nous publierons la confirmation ici. Je vérifie ensuite avec l’équipe produit si une ancienne publication prête à confusion.",
			},
			{
				id: "community-mistake",
				topic: ["Modération · 3", "Moderation · 3", "Модерация · 3", "الإشراف · 3"],
				lesson: ["Modération", "Moderation", "Модерация", "الإشراف"],
				prompt: ["Votre publication indique le mauvais horaire. Comment corrigez-vous ?", "Your post lists the wrong opening time. How do you correct it?", "В посте неверные часы работы. Как исправите?", "نشرت موعدًا خاطئًا. كيف تصححه؟"],
				hint: ["Formulez votre première réponse.", "Give your opening reply.", "Сформулируйте первую реплику.", "صغ ردك الأول."],
				example: "Après confirmation auprès du magasin, je publie une correction visible. « Correction pour samedi, ouverture à 10 h. Merci de nous avoir signalé cette erreur. » Je mets aussi à jour le visuel.",
			},
			{
				id: "community-clicks",
				topic: ["Bilan de campagne · 1", "Campaign review · 1", "Анализ кампании · 1", "تحليل الحملة · 1"],
				lesson: ["Bilan de campagne", "Campaign review", "Анализ кампании", "تحليل الحملة"],
				prompt: ["A obtient 60 clics sur 3 000 impressions, B en obtient 45 sur 1 500. Que retenez-vous ?", "A gets 60 clicks from 3,000 impressions, B gets 45 from 1,500. What stands out?", "У A 60 кликов на 3000 показов, у B 45 на 1500. Какой вывод?", "حقق أ 60 نقرة من 3000 ظهور وب 45 من 1500. ماذا تستنتج؟"],
				hint: ["Donnez un chiffre puis une décision.", "Give a number and a decision.", "Назовите число и решение.", "اذكر رقمًا وقرارًا."],
				example: "A apporte plus de visites potentielles mais B atteint 3 % contre 2 % pour A. Je reteste B sur une audience comparable avant de généraliser.",
				theory: ["Choisissez un indicateur lié au but de la campagne. Pour un taux de clics par impression, divisez les clics par les impressions. Une personne peut générer plusieurs impressions.", "Pick a metric tied to the goal. Divide clicks by impressions for click-through rate. One person can generate multiple impressions.", "Выберите метрику под цель. Для CTR разделите клики на показы и выразите результат в процентах. Один человек может дать несколько показов.", "اختر مقياسًا يناسب الهدف. اقسم النقرات على مرات الظهور لحساب معدل النقر. قد يرى الشخص المنشور عدة مرات."]
			},
			{
				id: "community-event",
				topic: ["Bilan de campagne · 2", "Campaign review · 2", "Анализ кампании · 2", "تحليل الحملة · 2"],
				lesson: ["Bilan de campagne", "Campaign review", "Анализ кампании", "تحليل الحملة"],
				prompt: ["Beaucoup de réactions mais deux inscriptions à un atelier. Que vérifiez-vous ?", "Many reactions but only two workshop sign-ups. What do you check?", "Много реакций и две записи на семинар. Что проверите?", "تفاعلات كثيرة وتسجيلان فقط في الورشة. ماذا تفحص؟"],
				hint: ["Donnez un chiffre puis une décision.", "Give a number and a decision.", "Назовите число и решение.", "اذكر رقمًا وقرارًا."],
				example: "Je compare les clics aux deux inscriptions et je teste le formulaire sur mobile. Si les visiteurs abandonnent au choix du créneau, je vérifie les horaires proposés.",
			},
			{
				id: "community-test",
				topic: ["Bilan de campagne · 3", "Campaign review · 3", "Анализ кампании · 3", "تحليل الحملة · 3"],
				lesson: ["Bilan de campagne", "Campaign review", "Анализ кампании", "تحليل الحملة"],
				prompt: ["Comment tester deux titres pour la même vidéo ?", "How do you test two titles for one video?", "Как сравните два заголовка одного видео?", "كيف تختبر عنوانين للفيديو نفسه؟"],
				hint: ["Donnez un chiffre puis une décision.", "Give a number and a decision.", "Назовите число и решение.", "اذكر رقمًا وقرارًا."],
				example: "Je répartis le public au hasard en deux groupes de taille comparable. Je garde la même miniature et je compare après 48 heures la part des impressions qui aboutissent à une lecture.",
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
