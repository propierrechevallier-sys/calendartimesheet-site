// text.js — textes de la calculatrice d'heures du site dans les 9 langues (seo/ESSAI-B.md). Vocabulaire de Google relevé
// dans langues/glossaire.md (événement, agenda, Termin, afspraak, 予定…) et registre de chaque langue (Sie, vous, tú, você,
// です/ます, je). Une phrase à deux formes = [singulier, pluriel] ; {n}, {name}… sont remplis par say().
var AH = (typeof AH !== 'undefined') ? AH : {};
AH.calcText = (function () {
  'use strict';
  var TEXT = {
    en: {
      msg: {
        'not-zip': 'This .zip could not be opened. Try unzipping it and dropping the .ics files.',
        'no-inflate': 'Your browser cannot open .zip files. Unzip the export first, then drop the .ics files.',
        'zip-method': 'This .zip uses a compression the calculator cannot read. Unzip it first, then drop the .ics files.',
        'no-ics': 'No calendar file (.ics) was found in what you dropped.',
        date: 'Choose a valid start date and end date.', order: 'The end date is before the start date.', tooLong: 'Choose a period of 366 days or less.'
      },
      reading: 'Reading your calendar…', placeholder: 'Your totals appear here as soon as a file is read.',
      invalidPeriod: 'Choose a valid period to see your totals.', notCalendar: '{name}: not a calendar file',
      inPeriod: ['{n} event in the period', '{n} events in the period'], heading: '{from} to {to} · times in {zone}',
      summary: ['{hours} hours in {n} event', '{hours} hours in {n} events'], leftOut: 'left out: {list}',
      left: { allDay: ['{n} all-day', '{n} all-day'], declined: ['{n} declined', '{n} declined'], free: ['{n} marked free', '{n} marked free'], duplicate: ['{n} found twice', '{n} found twice'] },
      byKeyword: 'By keyword', byCalendar: 'By calendar', byWeek: 'By week',
      colKeyword: 'Keyword', colCalendar: 'Calendar', colWeek: 'Week starting', colHours: 'Hours', colEvents: 'Events',
      partWeek: '(part of the week)', noKeyword: 'No keyword', noTitle: '(no title)',
      warnRule: ['{n} repeating event uses a rule this calculator cannot expand; only the first date is counted: {titles}.',
        '{n} repeating events use a rule this calculator cannot expand; only the first date is counted: {titles}.'],
      warnLong: ['{n} repeating event goes back too far to be expanded in full; the total may be short: {titles}.',
        '{n} repeating events go back too far to be expanded in full; the total may be short: {titles}.']
    },
    de: {
      msg: {
        'not-zip': 'Diese ZIP-Datei ließ sich nicht öffnen. Entpacken Sie sie und legen Sie die .ics-Dateien hier ab.',
        'no-inflate': 'Ihr Browser kann keine ZIP-Dateien öffnen. Entpacken Sie den Export zuerst und legen Sie dann die .ics-Dateien hier ab.',
        'zip-method': 'Diese ZIP-Datei verwendet eine Komprimierung, die der Rechner nicht lesen kann. Entpacken Sie sie zuerst und legen Sie dann die .ics-Dateien hier ab.',
        'no-ics': 'In den abgelegten Dateien wurde keine Kalenderdatei (.ics) gefunden.',
        date: 'Wählen Sie ein gültiges Start- und Enddatum.', order: 'Das Enddatum liegt vor dem Startdatum.', tooLong: 'Wählen Sie einen Zeitraum von höchstens 366 Tagen.'
      },
      reading: 'Ihr Kalender wird gelesen …', placeholder: 'Ihre Summen erscheinen hier, sobald eine Datei gelesen ist.',
      invalidPeriod: 'Wählen Sie einen gültigen Zeitraum, um Ihre Summen zu sehen.', notCalendar: '{name}: keine Kalenderdatei',
      inPeriod: ['{n} Termin im Zeitraum', '{n} Termine im Zeitraum'], heading: '{from} bis {to} · Uhrzeiten in {zone}',
      summary: ['{hours} Stunden in {n} Termin', '{hours} Stunden in {n} Terminen'], leftOut: 'nicht gezählt: {list}',
      left: { allDay: ['{n} ganztägig', '{n} ganztägig'], declined: ['{n} abgelehnt', '{n} abgelehnt'], free: ['{n} als verfügbar angezeigt', '{n} als verfügbar angezeigt'], duplicate: ['{n} doppelt', '{n} doppelt'] },
      byKeyword: 'Nach Stichwort', byCalendar: 'Nach Kalender', byWeek: 'Nach Woche',
      colKeyword: 'Stichwort', colCalendar: 'Kalender', colWeek: 'Woche ab', colHours: 'Stunden', colEvents: 'Termine',
      partWeek: '(Teil der Woche)', noKeyword: 'Ohne Stichwort', noTitle: '(ohne Titel)',
      warnRule: ['{n} wiederkehrender Termin nutzt eine Regel, die der Rechner nicht auflösen kann; nur das erste Datum wird gezählt: {titles}.',
        '{n} wiederkehrende Termine nutzen eine Regel, die der Rechner nicht auflösen kann; nur das erste Datum wird gezählt: {titles}.'],
      warnLong: ['{n} wiederkehrender Termin reicht zu weit zurück, um vollständig berechnet zu werden; die Summe kann zu niedrig sein: {titles}.',
        '{n} wiederkehrende Termine reichen zu weit zurück, um vollständig berechnet zu werden; die Summe kann zu niedrig sein: {titles}.']
    },
    fr: {
      msg: {
        'not-zip': 'Impossible d’ouvrir ce .zip. Décompressez-le et déposez les fichiers .ics.',
        'no-inflate': 'Votre navigateur ne sait pas ouvrir les fichiers .zip. Décompressez d’abord l’export, puis déposez les fichiers .ics.',
        'zip-method': 'Ce .zip utilise une compression que la calculatrice ne sait pas lire. Décompressez-le d’abord, puis déposez les fichiers .ics.',
        'no-ics': 'Aucun fichier d’agenda (.ics) dans ce que vous avez déposé.',
        date: 'Choisissez une date de début et une date de fin valides.', order: 'La date de fin est antérieure à la date de début.', tooLong: 'Choisissez une période de 366 jours au plus.'
      },
      reading: 'Lecture de votre agenda…', placeholder: 'Vos totaux s’affichent ici dès qu’un fichier est lu.',
      invalidPeriod: 'Choisissez une période valide pour voir vos totaux.', notCalendar: '{name} : ce n’est pas un fichier d’agenda',
      inPeriod: ['{n} événement dans la période', '{n} événements dans la période'], heading: 'Du {from} au {to} · fuseau horaire : {zone}',
      summary: ['{hours} heures sur {n} événement', '{hours} heures sur {n} événements'], leftOut: 'non comptés : {list}',
      left: { allDay: ['{n} (journée entière)', '{n} (journée entière)'], declined: ['{n} (refusé)', '{n} (refusés)'], free: ['{n} (affiché comme disponible)', '{n} (affichés comme disponibles)'], duplicate: ['{n} (en double)', '{n} (en double)'] },
      byKeyword: 'Par mot-clé', byCalendar: 'Par agenda', byWeek: 'Par semaine',
      colKeyword: 'Mot-clé', colCalendar: 'Agenda', colWeek: 'Semaine du', colHours: 'Heures', colEvents: 'Événements',
      partWeek: '(partie de la semaine)', noKeyword: 'Sans mot-clé', noTitle: '(sans titre)',
      warnRule: ['{n} événement périodique suit une règle que la calculatrice ne sait pas développer ; seule la première date est comptée : {titles}.',
        '{n} événements périodiques suivent une règle que la calculatrice ne sait pas développer ; seule la première date est comptée : {titles}.'],
      warnLong: ['{n} événement périodique remonte trop loin pour être développé en entier ; le total peut être inférieur à la réalité : {titles}.',
        '{n} événements périodiques remontent trop loin pour être développés en entier ; le total peut être inférieur à la réalité : {titles}.']
    },
    es: {
      msg: {
        'not-zip': 'No se ha podido abrir este .zip. Descomprímelo y suelta aquí los archivos .ics.',
        'no-inflate': 'Tu navegador no puede abrir archivos .zip. Descomprime primero la exportación y suelta aquí los archivos .ics.',
        'zip-method': 'Este .zip usa una compresión que la calculadora no puede leer. Descomprímelo primero y suelta aquí los archivos .ics.',
        'no-ics': 'No se ha encontrado ningún archivo de calendario (.ics) en lo que has soltado.',
        date: 'Elige una fecha de inicio y una fecha de fin válidas.', order: 'La fecha de fin es anterior a la de inicio.', tooLong: 'Elige un periodo de 366 días como máximo.'
      },
      reading: 'Leyendo tu calendario…', placeholder: 'Tus totales aparecerán aquí en cuanto se lea un archivo.',
      invalidPeriod: 'Elige un periodo válido para ver tus totales.', notCalendar: '{name}: no es un archivo de calendario',
      inPeriod: ['{n} evento en el periodo', '{n} eventos en el periodo'], heading: 'Del {from} al {to} · horas en {zone}',
      summary: ['{hours} horas en {n} evento', '{hours} horas en {n} eventos'], leftOut: 'sin contar: {list}',
      left: { allDay: ['{n} (todo el día)', '{n} (todo el día)'], declined: ['{n} (rechazado)', '{n} (rechazados)'], free: ['{n} (mostrado como disponible)', '{n} (mostrados como disponible)'], duplicate: ['{n} (duplicado)', '{n} (duplicados)'] },
      byKeyword: 'Por palabra clave', byCalendar: 'Por calendario', byWeek: 'Por semana',
      colKeyword: 'Palabra clave', colCalendar: 'Calendario', colWeek: 'Semana del', colHours: 'Horas', colEvents: 'Eventos',
      partWeek: '(parte de la semana)', noKeyword: 'Sin palabra clave', noTitle: '(sin título)',
      warnRule: ['{n} evento periódico usa una regla que la calculadora no sabe desarrollar; solo se cuenta la primera fecha: {titles}.',
        '{n} eventos periódicos usan una regla que la calculadora no sabe desarrollar; solo se cuenta la primera fecha: {titles}.'],
      warnLong: ['{n} evento periódico empezó hace demasiado tiempo para desarrollarlo entero; el total puede quedarse corto: {titles}.',
        '{n} eventos periódicos empezaron hace demasiado tiempo para desarrollarlos enteros; el total puede quedarse corto: {titles}.']
    },
    'pt-BR': {
      msg: {
        'not-zip': 'Não foi possível abrir este .zip. Descompacte-o e solte aqui os arquivos .ics.',
        'no-inflate': 'Seu navegador não consegue abrir arquivos .zip. Descompacte a exportação primeiro e depois solte aqui os arquivos .ics.',
        'zip-method': 'Este .zip usa uma compactação que a calculadora não consegue ler. Descompacte-o primeiro e depois solte aqui os arquivos .ics.',
        'no-ics': 'Nenhum arquivo de agenda (.ics) foi encontrado no que você soltou.',
        date: 'Escolha uma data de início e uma data de término válidas.', order: 'A data de término é anterior à data de início.', tooLong: 'Escolha um período de até 366 dias.'
      },
      reading: 'Lendo sua agenda…', placeholder: 'Seus totais aparecem aqui assim que um arquivo for lido.',
      invalidPeriod: 'Escolha um período válido para ver seus totais.', notCalendar: '{name}: não é um arquivo de agenda',
      inPeriod: ['{n} evento no período', '{n} eventos no período'], heading: 'De {from} a {to} · horários de {zone}',
      summary: ['{hours} horas em {n} evento', '{hours} horas em {n} eventos'], leftOut: 'não contados: {list}',
      left: { allDay: ['{n} (dia inteiro)', '{n} (dia inteiro)'], declined: ['{n} (recusado)', '{n} (recusados)'], free: ['{n} (mostrado como livre)', '{n} (mostrados como livre)'], duplicate: ['{n} (duplicado)', '{n} (duplicados)'] },
      byKeyword: 'Por palavra-chave', byCalendar: 'Por agenda', byWeek: 'Por semana',
      colKeyword: 'Palavra-chave', colCalendar: 'Agenda', colWeek: 'Semana de', colHours: 'Horas', colEvents: 'Eventos',
      partWeek: '(parte da semana)', noKeyword: 'Sem palavra-chave', noTitle: '(sem título)',
      warnRule: ['{n} evento recorrente usa uma regra que a calculadora não consegue expandir; só a primeira data é contada: {titles}.',
        '{n} eventos recorrentes usam uma regra que a calculadora não consegue expandir; só a primeira data é contada: {titles}.'],
      warnLong: ['{n} evento recorrente começa há tanto tempo que não pode ser expandido por inteiro; o total pode ficar abaixo do real: {titles}.',
        '{n} eventos recorrentes começam há tanto tempo que não podem ser expandidos por inteiro; o total pode ficar abaixo do real: {titles}.']
    },
    ja: {
      msg: {
        'not-zip': 'この .zip ファイルを開けませんでした。解凍して、.ics ファイルをドロップしてください。',
        'no-inflate': 'お使いのブラウザでは .zip ファイルを開けません。先にエクスポートしたファイルを解凍し、.ics ファイルをドロップしてください。',
        'zip-method': 'この .zip は、この集計ツールでは読めない圧縮方式を使っています。先に解凍し、.ics ファイルをドロップしてください。',
        'no-ics': 'ドロップしたファイルにカレンダー ファイル（.ics）が見つかりませんでした。',
        date: '有効な開始日と終了日を選んでください。', order: '終了日が開始日より前になっています。', tooLong: '366 日以内の期間を選んでください。'
      },
      reading: 'カレンダーを読み込んでいます…', placeholder: 'ファイルを読み込むと、ここに合計が表示されます。',
      invalidPeriod: '合計を表示するには、有効な期間を選んでください。', notCalendar: '{name}：カレンダー ファイルではありません',
      inPeriod: ['期間内の予定 {n} 件', '期間内の予定 {n} 件'], heading: '{from}～{to}・時刻は {zone}',
      summary: ['予定 {n} 件で {hours} 時間', '予定 {n} 件で {hours} 時間'], leftOut: '除外：{list}',
      left: { allDay: ['終日 {n} 件', '終日 {n} 件'], declined: ['辞退 {n} 件', '辞退 {n} 件'], free: ['「空き時間」{n} 件', '「空き時間」{n} 件'], duplicate: ['重複 {n} 件', '重複 {n} 件'] },
      byKeyword: 'キーワード別', byCalendar: 'カレンダー別', byWeek: '週別',
      colKeyword: 'キーワード', colCalendar: 'カレンダー', colWeek: '週の開始日', colHours: '時間', colEvents: '予定',
      partWeek: '（週の一部）', noKeyword: 'キーワードなし', noTitle: '（タイトルなし）',
      warnRule: ['定期的な予定 {n} 件は、この集計ツールでは展開できないルールを使っています。最初の日付のみを数えています：{titles}。',
        '定期的な予定 {n} 件は、この集計ツールでは展開できないルールを使っています。最初の日付のみを数えています：{titles}。'],
      warnLong: ['定期的な予定 {n} 件は開始日が古すぎるため、すべては展開できません。合計が実際より少ない可能性があります：{titles}。',
        '定期的な予定 {n} 件は開始日が古すぎるため、すべては展開できません。合計が実際より少ない可能性があります：{titles}。']
    },
    nl: {
      msg: {
        'not-zip': 'Dit .zip-bestand kon niet worden geopend. Pak het uit en zet de .ics-bestanden hier neer.',
        'no-inflate': 'Je browser kan geen .zip-bestanden openen. Pak de export eerst uit en zet daarna de .ics-bestanden hier neer.',
        'zip-method': 'Dit .zip-bestand gebruikt een compressiemethode die de calculator niet kan lezen. Pak het eerst uit en zet daarna de .ics-bestanden hier neer.',
        'no-ics': 'Er is geen agendabestand (.ics) gevonden in wat je hebt neergezet.',
        date: 'Kies een geldige begin- en einddatum.', order: 'De einddatum ligt vóór de begindatum.', tooLong: 'Kies een periode van maximaal 366 dagen.'
      },
      reading: 'Je agenda wordt gelezen…', placeholder: 'Je totalen verschijnen hier zodra een bestand is gelezen.',
      invalidPeriod: 'Kies een geldige periode om je totalen te zien.', notCalendar: '{name}: geen agendabestand',
      inPeriod: ['{n} afspraak in de periode', '{n} afspraken in de periode'], heading: '{from} t/m {to} · tijden in {zone}',
      summary: ['{hours} uur in {n} afspraak', '{hours} uur in {n} afspraken'], leftOut: 'niet meegeteld: {list}',
      left: { allDay: ['{n} (hele dag)', '{n} (hele dag)'], declined: ['{n} (geweigerd)', '{n} (geweigerd)'], free: ['{n} (weergegeven als beschikbaar)', '{n} (weergegeven als beschikbaar)'], duplicate: ['{n} (dubbel)', '{n} (dubbel)'] },
      byKeyword: 'Per trefwoord', byCalendar: 'Per agenda', byWeek: 'Per week',
      colKeyword: 'Trefwoord', colCalendar: 'Agenda', colWeek: 'Week vanaf', colHours: 'Uren', colEvents: 'Afspraken',
      partWeek: '(deel van de week)', noKeyword: 'Zonder trefwoord', noTitle: '(geen titel)',
      warnRule: ['{n} terugkerende afspraak gebruikt een regel die de calculator niet kan uitwerken; alleen de eerste datum telt mee: {titles}.',
        '{n} terugkerende afspraken gebruiken een regel die de calculator niet kan uitwerken; alleen de eerste datum telt mee: {titles}.'],
      warnLong: ['{n} terugkerende afspraak gaat te ver terug om volledig te worden uitgewerkt; het totaal kan te laag zijn: {titles}.',
        '{n} terugkerende afspraken gaan te ver terug om volledig te worden uitgewerkt; het totaal kan te laag zijn: {titles}.']
    },
    it: {
      msg: {
        'not-zip': 'Impossibile aprire questo .zip. Decomprimilo e trascina qui i file .ics.',
        'no-inflate': 'Il tuo browser non può aprire i file .zip. Decomprimi prima l’esportazione, poi trascina qui i file .ics.',
        'zip-method': 'Questo .zip usa una compressione che il calcolatore non riesce a leggere. Decomprimilo prima, poi trascina qui i file .ics.',
        'no-ics': 'Nessun file di calendario (.ics) tra quelli che hai trascinato.',
        date: 'Scegli una data di inizio e una data di fine valide.', order: 'La data di fine è precedente alla data di inizio.', tooLong: 'Scegli un periodo di 366 giorni al massimo.'
      },
      reading: 'Lettura del tuo calendario…', placeholder: 'I tuoi totali compaiono qui appena viene letto un file.',
      invalidPeriod: 'Scegli un periodo valido per vedere i tuoi totali.', notCalendar: '{name}: non è un file di calendario',
      inPeriod: ['{n} evento nel periodo', '{n} eventi nel periodo'], heading: 'Dal {from} al {to} · orari nel fuso {zone}',
      summary: ['{hours} ore in {n} evento', '{hours} ore in {n} eventi'], leftOut: 'non conteggiati: {list}',
      left: { allDay: ['{n} (giorno intero)', '{n} (giorno intero)'], declined: ['{n} (rifiutato)', '{n} (rifiutati)'], free: ['{n} (mostrato come disponibile)', '{n} (mostrati come disponibile)'], duplicate: ['{n} (doppione)', '{n} (doppioni)'] },
      byKeyword: 'Per parola chiave', byCalendar: 'Per calendario', byWeek: 'Per settimana',
      colKeyword: 'Parola chiave', colCalendar: 'Calendario', colWeek: 'Settimana dal', colHours: 'Ore', colEvents: 'Eventi',
      partWeek: '(parte della settimana)', noKeyword: 'Senza parola chiave', noTitle: '(senza titolo)',
      warnRule: ['{n} evento ricorrente usa una regola che il calcolatore non sa espandere; viene contata solo la prima data: {titles}.',
        '{n} eventi ricorrenti usano una regola che il calcolatore non sa espandere; viene contata solo la prima data: {titles}.'],
      warnLong: ['{n} evento ricorrente parte da troppo tempo per essere espanso per intero; il totale potrebbe essere inferiore al reale: {titles}.',
        '{n} eventi ricorrenti partono da troppo tempo per essere espansi per intero; il totale potrebbe essere inferiore al reale: {titles}.']
    },
    // Polonais : « one » (le nombre 1) seul prend l'index 0 ; 2-4, 5 et plus et les non-entiers prennent l'index 1.
    // Les deux formes sont donc identiques, écrites sans accord (« Wydarzenia: {n} »).
    pl: {
      msg: {
        'not-zip': 'Nie udało się otworzyć tego pliku .zip. Rozpakuj go i upuść tutaj pliki .ics.',
        'no-inflate': 'Twoja przeglądarka nie potrafi otwierać plików .zip. Najpierw rozpakuj eksport, a potem upuść tutaj pliki .ics.',
        'zip-method': 'Ten plik .zip używa kompresji, której kalkulator nie potrafi odczytać. Najpierw go rozpakuj, a potem upuść tutaj pliki .ics.',
        'no-ics': 'Wśród upuszczonych plików nie znaleziono pliku kalendarza (.ics).',
        date: 'Wybierz prawidłową datę początkową i końcową.', order: 'Data końcowa jest wcześniejsza niż data początkowa.', tooLong: 'Wybierz okres nie dłuższy niż 366 dni.'
      },
      reading: 'Wczytywanie Twojego kalendarza…', placeholder: 'Twoje sumy pojawią się tutaj, gdy tylko plik zostanie wczytany.',
      invalidPeriod: 'Wybierz prawidłowy okres, aby zobaczyć swoje sumy.', notCalendar: '{name}: to nie jest plik kalendarza',
      inPeriod: ['Wydarzenia w okresie: {n}', 'Wydarzenia w okresie: {n}'], heading: 'Od {from} do {to} · godziny w strefie: {zone}',
      summary: ['{hours} h (wydarzenia: {n})', '{hours} h (wydarzenia: {n})'], leftOut: 'nie wliczono: {list}',
      left: { allDay: ['całodniowe: {n}', 'całodniowe: {n}'], declined: ['odrzucone: {n}', 'odrzucone: {n}'], free: ['pokazane jako dostępne: {n}', 'pokazane jako dostępne: {n}'], duplicate: ['duplikaty: {n}', 'duplikaty: {n}'] },
      byKeyword: 'Według słowa kluczowego', byCalendar: 'Według kalendarza', byWeek: 'Według tygodnia',
      colKeyword: 'Słowo kluczowe', colCalendar: 'Kalendarz', colWeek: 'Tydzień od', colHours: 'Godziny', colEvents: 'Wydarzenia',
      partWeek: '(część tygodnia)', noKeyword: 'Bez słowa kluczowego', noTitle: '(bez tytułu)',
      warnRule: ['Wydarzenia cykliczne z regułą, której kalkulator nie potrafi rozwinąć: {n}. Liczona jest tylko pierwsza data: {titles}.',
        'Wydarzenia cykliczne z regułą, której kalkulator nie potrafi rozwinąć: {n}. Liczona jest tylko pierwsza data: {titles}.'],
      warnLong: ['Wydarzenia cykliczne zaczynające się zbyt dawno, by rozwinąć je w całości: {n}. Suma może być niższa od rzeczywistej: {titles}.',
        'Wydarzenia cykliczne zaczynające się zbyt dawno, by rozwinąć je w całości: {n}. Suma może być niższa od rzeczywistej: {titles}.']
    }
  };
  // Calculatrice d'heures facturables (billable.js, 2026-10-17) : mêmes langues, mêmes règles d'emplacements.
  TEXT.en.bill = { placeholder: 'Type one duration per line to see the result.', colEntry: 'Entry', colTime: 'Time', colDecimal: 'Decimal hours',
    colBilled: 'Billed', colAmount: 'Amount', total: 'Total', invalid: ['{n} line could not be read: {list}.', '{n} lines could not be read: {list}.'],
    sub: '{hours} hours billed for {real} worked', subAmount: '{hours} hours billed for {real} worked · amount {amount}',
    once: 'Rounding only the total instead: {billed} ({hours} hours).', onceAmount: 'Rounding only the total instead: {billed} ({hours} hours), {amount}.' };
  TEXT.de.bill = { placeholder: 'Geben Sie eine Dauer pro Zeile ein, um das Ergebnis zu sehen.', colEntry: 'Eingabe', colTime: 'Dauer', colDecimal: 'Dezimalstunden',
    colBilled: 'Abgerechnet', colAmount: 'Betrag', total: 'Summe', invalid: ['{n} Zeile konnte nicht gelesen werden: {list}.', '{n} Zeilen konnten nicht gelesen werden: {list}.'],
    sub: '{hours} Stunden abgerechnet bei {real} Arbeitszeit', subAmount: '{hours} Stunden abgerechnet bei {real} Arbeitszeit · Betrag {amount}',
    once: 'Wenn nur die Summe gerundet wird: {billed} ({hours} Stunden).', onceAmount: 'Wenn nur die Summe gerundet wird: {billed} ({hours} Stunden), {amount}.' };
  TEXT.fr.bill = { placeholder: 'Tapez une durée par ligne pour voir le résultat.', colEntry: 'Saisie', colTime: 'Durée', colDecimal: 'Heures décimales',
    colBilled: 'Facturé', colAmount: 'Montant', total: 'Total', invalid: ['{n} ligne illisible : {list}.', '{n} lignes illisibles : {list}.'],
    sub: '{hours} h facturées pour {real} de travail', subAmount: '{hours} h facturées pour {real} de travail · montant {amount}',
    once: 'En arrondissant seulement le total : {billed} ({hours} h).', onceAmount: 'En arrondissant seulement le total : {billed} ({hours} h), {amount}.' };
  TEXT.es.bill = { placeholder: 'Escribe una duración por línea para ver el resultado.', colEntry: 'Entrada', colTime: 'Duración', colDecimal: 'Horas decimales',
    colBilled: 'Facturado', colAmount: 'Importe', total: 'Total', invalid: ['No se ha podido leer {n} línea: {list}.', 'No se han podido leer {n} líneas: {list}.'],
    sub: '{hours} horas facturadas por {real} de trabajo', subAmount: '{hours} horas facturadas por {real} de trabajo · importe {amount}',
    once: 'Si solo redondeas el total: {billed} ({hours} horas).', onceAmount: 'Si solo redondeas el total: {billed} ({hours} horas), {amount}.' };
  TEXT['pt-BR'].bill = { placeholder: 'Digite uma duração por linha para ver o resultado.', colEntry: 'Entrada', colTime: 'Duração', colDecimal: 'Horas decimais',
    colBilled: 'Faturado', colAmount: 'Valor', total: 'Total', invalid: ['{n} linha não pôde ser lida: {list}.', '{n} linhas não puderam ser lidas: {list}.'],
    sub: '{hours} horas faturadas por {real} de trabalho', subAmount: '{hours} horas faturadas por {real} de trabalho · valor {amount}',
    once: 'Arredondando só o total: {billed} ({hours} horas).', onceAmount: 'Arredondando só o total: {billed} ({hours} horas), {amount}.' };
  TEXT.ja.bill = { placeholder: '1 行に 1 つずつ時間を入力すると、結果が表示されます。', colEntry: '入力', colTime: '時間', colDecimal: '10進数の時間',
    colBilled: '請求時間', colAmount: '金額', total: '合計', invalid: ['読み取れない行が {n} 行あります：{list}。', '読み取れない行が {n} 行あります：{list}。'],
    sub: '作業時間 {real} に対して請求 {hours} 時間', subAmount: '作業時間 {real} に対して請求 {hours} 時間・金額 {amount}',
    once: '合計だけを切り上げた場合：{billed}（{hours} 時間）。', onceAmount: '合計だけを切り上げた場合：{billed}（{hours} 時間）、{amount}。' };
  TEXT.nl.bill = { placeholder: 'Typ één duur per regel om het resultaat te zien.', colEntry: 'Invoer', colTime: 'Duur', colDecimal: 'Decimale uren',
    colBilled: 'Gefactureerd', colAmount: 'Bedrag', total: 'Totaal', invalid: ['{n} regel kon niet worden gelezen: {list}.', '{n} regels konden niet worden gelezen: {list}.'],
    sub: '{hours} uur gefactureerd voor {real} werk', subAmount: '{hours} uur gefactureerd voor {real} werk · bedrag {amount}',
    once: 'Als je alleen het totaal afrondt: {billed} ({hours} uur).', onceAmount: 'Als je alleen het totaal afrondt: {billed} ({hours} uur), {amount}.' };
  TEXT.it.bill = { placeholder: 'Scrivi una durata per riga per vedere il risultato.', colEntry: 'Voce', colTime: 'Durata', colDecimal: 'Ore decimali',
    colBilled: 'Fatturato', colAmount: 'Importo', total: 'Totale', invalid: ['{n} riga non leggibile: {list}.', '{n} righe non leggibili: {list}.'],
    sub: '{hours} ore fatturate per {real} di lavoro', subAmount: '{hours} ore fatturate per {real} di lavoro · importo {amount}',
    once: 'Arrotondando solo il totale: {billed} ({hours} ore).', onceAmount: 'Arrotondando solo il totale: {billed} ({hours} ore), {amount}.' };
  TEXT.pl.bill = { placeholder: 'Wpisz jeden czas w wierszu, aby zobaczyć wynik.', colEntry: 'Wpis', colTime: 'Czas', colDecimal: 'Godziny dziesiętne',
    colBilled: 'Rozliczone', colAmount: 'Kwota', total: 'Razem', invalid: ['Nie udało się odczytać wierszy: {n} ({list}).', 'Nie udało się odczytać wierszy: {n} ({list}).'],
    sub: 'Rozliczono {hours} h przy czasie pracy {real}', subAmount: 'Rozliczono {hours} h przy czasie pracy {real} · kwota {amount}',
    once: 'Przy zaokrągleniu samej sumy: {billed} ({hours} h).', onceAmount: 'Przy zaokrągleniu samej sumy: {billed} ({hours} h), {amount}.' };
  // Convertisseur Excel et CSV (2026-10-19) : en-têtes repris de la feuille du module (src/core/i18n.js : col.date, col.start,
  // col.end, export.calendar, st.total, st.partial) ; lieu et description avec les mots de Google Agenda dans chaque langue.
  TEXT.en.conv = { invalidPeriod: 'Choose a valid period to see your events.', msg: { 'zip-method': 'This .zip uses a compression the converter cannot read. Unzip it first, then drop the .ics files.' },
    placeholder: 'Your events appear here as soon as a file is read.', summary: ['{n} event · {hours} hours', '{n} events · {hours} hours'],
    preview: 'Preview of the first {shown} lines. The downloaded file has all {n}.', none: 'No event in this period.',
    heads: { date: 'Date', start: 'Start', end: 'End', duration: 'Duration', hours: 'Hours', title: 'Title', calendar: 'Calendar', location: 'Location', description: 'Description' },
    sheet: 'Events', total: 'Total', part: '(partial)',
    warnRule: ['{n} repeating event uses a rule this converter cannot expand; only its first date is listed: {titles}.',
      '{n} repeating events use a rule this converter cannot expand; only their first date is listed: {titles}.'],
    warnLong: ['{n} repeating event goes back too far to be expanded in full; some of its dates may be missing: {titles}.',
      '{n} repeating events go back too far to be expanded in full; some of their dates may be missing: {titles}.'] };
  TEXT.de.conv = { invalidPeriod: 'Wählen Sie einen gültigen Zeitraum, um Ihre Termine zu sehen.', msg: { 'zip-method': 'Diese ZIP-Datei verwendet eine Komprimierung, die der Konverter nicht lesen kann. Entpacken Sie sie zuerst und legen Sie dann die .ics-Dateien hier ab.' },
    placeholder: 'Ihre Termine erscheinen hier, sobald eine Datei gelesen ist.', summary: ['{n} Termin · {hours} Stunden', '{n} Termine · {hours} Stunden'],
    preview: 'Vorschau der ersten {shown} Zeilen. Die heruntergeladene Datei enthält alle {n}.', none: 'Keine Termine in diesem Zeitraum.',
    heads: { date: 'Datum', start: 'Beginn', end: 'Ende', duration: 'Dauer', hours: 'Stunden', title: 'Titel', calendar: 'Kalender', location: 'Ort', description: 'Beschreibung' },
    sheet: 'Termine', total: 'Gesamt', part: '(teilweise)',
    warnRule: ['{n} wiederkehrender Termin nutzt eine Regel, die der Konverter nicht auflösen kann; nur das erste Datum wird aufgeführt: {titles}.',
      '{n} wiederkehrende Termine nutzen eine Regel, die der Konverter nicht auflösen kann; nur das erste Datum wird aufgeführt: {titles}.'],
    warnLong: ['{n} wiederkehrender Termin reicht zu weit zurück, um vollständig aufgelöst zu werden; einzelne Termine können fehlen: {titles}.',
      '{n} wiederkehrende Termine reichen zu weit zurück, um vollständig aufgelöst zu werden; einzelne Termine können fehlen: {titles}.'] };
  TEXT.fr.conv = { invalidPeriod: 'Choisissez une période valide pour voir vos événements.', msg: { 'zip-method': 'Ce .zip utilise une compression que le convertisseur ne sait pas lire. Décompressez-le d’abord, puis déposez les fichiers .ics.' },
    placeholder: 'Vos événements s’affichent ici dès qu’un fichier est lu.', summary: ['{n} événement · {hours} h', '{n} événements · {hours} h'],
    preview: 'Aperçu des {shown} premières lignes. Le fichier téléchargé les contient toutes ({n}).', none: 'Aucun événement sur cette période.',
    heads: { date: 'Date', start: 'Début', end: 'Fin', duration: 'Durée', hours: 'Heures', title: 'Titre', calendar: 'Agenda', location: 'Lieu', description: 'Description' },
    sheet: 'Événements', total: 'Total', part: '(partiel)',
    warnRule: ['{n} événement périodique suit une règle que le convertisseur ne sait pas développer ; seule sa première date figure dans le fichier : {titles}.',
      '{n} événements périodiques suivent une règle que le convertisseur ne sait pas développer ; seule leur première date figure dans le fichier : {titles}.'],
    warnLong: ['{n} événement périodique remonte trop loin pour être développé en entier ; certaines dates peuvent manquer : {titles}.',
      '{n} événements périodiques remontent trop loin pour être développés en entier ; certaines dates peuvent manquer : {titles}.'] };
  TEXT.es.conv = { invalidPeriod: 'Elige un periodo válido para ver tus eventos.', msg: { 'zip-method': 'Este .zip usa una compresión que el conversor no puede leer. Descomprímelo primero y suelta aquí los archivos .ics.' },
    placeholder: 'Tus eventos aparecen aquí en cuanto se lee un archivo.', summary: ['{n} evento · {hours} horas', '{n} eventos · {hours} horas'],
    preview: 'Vista previa de las primeras {shown} filas. El archivo descargado las incluye todas ({n}).', none: 'No hay eventos en este periodo.',
    heads: { date: 'Fecha', start: 'Inicio', end: 'Fin', duration: 'Duración', hours: 'Horas', title: 'Título', calendar: 'Calendario', location: 'Ubicación', description: 'Descripción' },
    sheet: 'Eventos', total: 'Total', part: '(parcial)',
    warnRule: ['{n} evento periódico usa una regla que el conversor no puede desplegar; solo aparece su primera fecha: {titles}.',
      '{n} eventos periódicos usan una regla que el conversor no puede desplegar; solo aparece la primera fecha de cada uno: {titles}.'],
    warnLong: ['{n} evento periódico empezó hace demasiado tiempo para desplegarlo entero; pueden faltar fechas: {titles}.',
      '{n} eventos periódicos empezaron hace demasiado tiempo para desplegarlos enteros; pueden faltar fechas: {titles}.'] };
  TEXT['pt-BR'].conv = { invalidPeriod: 'Escolha um período válido para ver seus eventos.', msg: { 'zip-method': 'Este .zip usa uma compactação que o conversor não consegue ler. Descompacte-o primeiro e depois solte aqui os arquivos .ics.' },
    placeholder: 'Seus eventos aparecem aqui assim que um arquivo é lido.', summary: ['{n} evento · {hours} horas', '{n} eventos · {hours} horas'],
    preview: 'Prévia das primeiras {shown} linhas. O arquivo baixado tem todas as {n}.', none: 'Nenhum evento neste período.',
    heads: { date: 'Data', start: 'Início', end: 'Fim', duration: 'Duração', hours: 'Horas', title: 'Título', calendar: 'Agenda', location: 'Local', description: 'Descrição' },
    sheet: 'Eventos', total: 'Total', part: '(parcial)',
    warnRule: ['{n} evento recorrente usa uma regra que o conversor não consegue expandir; só a primeira data aparece: {titles}.',
      '{n} eventos recorrentes usam uma regra que o conversor não consegue expandir; só a primeira data aparece: {titles}.'],
    warnLong: ['{n} evento recorrente começa há tempo demais para ser expandido por completo; algumas datas podem faltar: {titles}.',
      '{n} eventos recorrentes começam há tempo demais para serem expandidos por completo; algumas datas podem faltar: {titles}.'] };
  TEXT.ja.conv = { invalidPeriod: '予定を表示するには、有効な期間を選んでください。', msg: { 'zip-method': 'この .zip は、この変換ツールでは読めない圧縮方式を使っています。先に解凍し、.ics ファイルをドロップしてください。' },
    placeholder: 'ファイルを読み込むと、ここに予定が表示されます。', summary: ['{n} 件の予定・{hours} 時間', '{n} 件の予定・{hours} 時間'],
    preview: '最初の {shown} 行のプレビューです。ダウンロードしたファイルには {n} 行すべてが含まれます。', none: 'この期間に予定はありません。',
    heads: { date: '日付', start: '開始', end: '終了', duration: '所要時間', hours: '時間（10進数）', title: 'タイトル', calendar: 'カレンダー', location: '場所', description: '説明' },
    sheet: '予定', total: '合計', part: '（一部）',
    warnRule: ['定期的な予定 {n} 件は、このツールでは展開できないルールを使っています。最初の日付のみを出力しています：{titles}。',
      '定期的な予定 {n} 件は、このツールでは展開できないルールを使っています。最初の日付のみを出力しています：{titles}。'],
    warnLong: ['定期的な予定 {n} 件は開始日が古すぎるため、すべてを展開できません。一部の日付が欠けている可能性があります：{titles}。',
      '定期的な予定 {n} 件は開始日が古すぎるため、すべてを展開できません。一部の日付が欠けている可能性があります：{titles}。'] };
  TEXT.nl.conv = { invalidPeriod: 'Kies een geldige periode om je afspraken te zien.', msg: { 'zip-method': 'Dit .zip-bestand gebruikt een compressiemethode die de converter niet kan lezen. Pak het eerst uit en zet daarna de .ics-bestanden hier neer.' },
    placeholder: 'Je afspraken verschijnen hier zodra een bestand is gelezen.', summary: ['{n} afspraak · {hours} uur', '{n} afspraken · {hours} uur'],
    preview: 'Voorbeeld van de eerste {shown} regels. Het gedownloade bestand bevat alle {n} regels.', none: 'Geen afspraken in deze periode.',
    heads: { date: 'Datum', start: 'Begin', end: 'Einde', duration: 'Duur', hours: 'Uren', title: 'Titel', calendar: 'Agenda', location: 'Locatie', description: 'Beschrijving' },
    sheet: 'Afspraken', total: 'Totaal', part: '(gedeeltelijk)',
    warnRule: ['{n} terugkerende afspraak gebruikt een regel die de converter niet kan uitwerken; alleen de eerste datum staat erin: {titles}.',
      '{n} terugkerende afspraken gebruiken een regel die de converter niet kan uitwerken; alleen de eerste datum staat erin: {titles}.'],
    warnLong: ['{n} terugkerende afspraak gaat te ver terug om volledig te worden uitgewerkt; sommige datums kunnen ontbreken: {titles}.',
      '{n} terugkerende afspraken gaan te ver terug om volledig te worden uitgewerkt; sommige datums kunnen ontbreken: {titles}.'] };
  TEXT.it.conv = { invalidPeriod: 'Scegli un periodo valido per vedere i tuoi eventi.', msg: { 'zip-method': 'Questo .zip usa una compressione che il convertitore non riesce a leggere. Decomprimilo prima, poi trascina qui i file .ics.' },
    placeholder: 'I tuoi eventi compaiono qui appena viene letto un file.', summary: ['{n} evento · {hours} ore', '{n} eventi · {hours} ore'],
    preview: 'Anteprima delle prime {shown} righe. Il file scaricato le contiene tutte ({n}).', none: 'Nessun evento in questo periodo.',
    heads: { date: 'Data', start: 'Inizio', end: 'Fine', duration: 'Durata', hours: 'Ore', title: 'Titolo', calendar: 'Calendario', location: 'Luogo', description: 'Descrizione' },
    sheet: 'Eventi', total: 'Totale', part: '(parziale)',
    warnRule: ['{n} evento ricorrente usa una regola che il convertitore non sa espandere; nel file compare solo la prima data: {titles}.',
      '{n} eventi ricorrenti usano una regola che il convertitore non sa espandere; nel file compare solo la prima data di ciascuno: {titles}.'],
    warnLong: ['{n} evento ricorrente parte da troppo tempo per essere espanso per intero; alcune date potrebbero mancare: {titles}.',
      '{n} eventi ricorrenti partono da troppo tempo per essere espansi per intero; alcune date potrebbero mancare: {titles}.'] };
  TEXT.pl.conv = { invalidPeriod: 'Wybierz prawidłowy okres, aby zobaczyć swoje wydarzenia.', msg: { 'zip-method': 'Ten plik .zip używa kompresji, której konwerter nie potrafi odczytać. Najpierw go rozpakuj, a potem upuść tutaj pliki .ics.' },
    placeholder: 'Twoje wydarzenia pojawią się tutaj, gdy tylko plik zostanie wczytany.', summary: ['Wydarzenia: {n} · {hours} h', 'Wydarzenia: {n} · {hours} h'],
    preview: 'Podgląd pierwszych wierszy: {shown} z {n}. Pobrany plik zawiera wszystkie wiersze.', none: 'Brak wydarzeń w tym okresie.',
    heads: { date: 'Data', start: 'Początek', end: 'Koniec', duration: 'Czas trwania', hours: 'Godziny', title: 'Tytuł', calendar: 'Kalendarz', location: 'Lokalizacja', description: 'Opis' },
    sheet: 'Wydarzenia', total: 'Razem', part: '(częściowo)',
    warnRule: ['Wydarzenia cykliczne z regułą, której konwerter nie potrafi rozwinąć: {n}. W pliku jest tylko pierwsza data: {titles}.',
      'Wydarzenia cykliczne z regułą, której konwerter nie potrafi rozwinąć: {n}. W pliku jest tylko pierwsza data: {titles}.'],
    warnLong: ['Wydarzenia cykliczne zaczynające się zbyt dawno, by rozwinąć je w całości: {n}. Może brakować niektórych dat: {titles}.',
      'Wydarzenia cykliczne zaczynające się zbyt dawno, by rozwinąć je w całości: {n}. Może brakować niektórych dat: {titles}.'] };
  // Code de langue de la page (« de-AT » → « de ») ; l'anglais par défaut.
  function lang(code) { var c = String(code || ''); if (TEXT[c]) return c; var b = c.split('-')[0]; return TEXT[b] ? b : 'en'; }
  // Pluriel selon CLDR (Intl.PluralRules) : « one » → première forme (0 et 1 en français et en portugais du Brésil, 1 ailleurs) ;
  // le japonais n'a qu'une forme, écrite deux fois.
  function plural(l, n) { return new Intl.PluralRules(l).select(n) === 'one' ? 0 : 1; }
  function get(l, key) { return key.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, TEXT[l]); }
  function say(code, key, vars) {
    var l = lang(code), v = vars || {}, s = get(l, key);
    if (s == null) s = get('en', key);
    // Clé inconnue : chaîne vide, jamais « undefined » à l'écran (l'appelant garde son texte de secours).
    if (s == null) return '';
    if (Array.isArray(s)) s = s[plural(l, Number(v.n))];
    return String(s).replace(/[{]([a-z]+)[}]/g, function (m, k) { return v[k] != null ? String(v[k]) : m; });
  }
  return { TEXT: TEXT, lang: lang, say: say };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = AH.calcText;
