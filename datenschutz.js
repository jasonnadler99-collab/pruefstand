/* Prüfstand – redaktionell überarbeiteter Fragenkatalog. */
window.PRUEFUNG = {
  "id": "datenschutz",
  "titel": "Datenschutz-Grundlagen für Jugendliche",
  "beschreibung": "Passwörter, Phishing, eigene und fremde Daten, Bildrechte, Einwilligung und deine Rechte nach der DSGVO. Dies ist Lernmaterial, keine Rechtsberatung.",
  "fragen": [
    {
      "id": "ds01",
      "frage": "Du musst ein neues Passwort erstellen. Welche Variante ist bei sicherer Aufbewahrung und ausschließlicher Nutzung für dieses Konto am besten geeignet?",
      "optionen": [
        "Ein kurzer Vorname mit angehängtem Geburtsjahr.",
        "Ein häufig verwendetes Wort mit einem einzelnen Sonderzeichen.",
        "Eine lange Passphrase aus mehreren zufällig ausgewählten Wörtern."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Länge, Zufälligkeit und Einzigartigkeit verbessern die Passwortsicherheit.",
      "quelle": {
        "name": "Bundesamt für Sicherheit in der Informationstechnik (BSI): Informationen für Verbraucherinnen und Verbraucher",
        "url": "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds02",
      "frage": "Ein Dienst erleidet ein Datenleck, bei dem dein Passwort veröffentlicht wird. Welche Gefahr besteht, wenn du es mehrfach verwendest?",
      "optionen": [
        "Der Schaden bleibt zwingend auf den ursprünglich betroffenen Dienst begrenzt.",
        "Angreifer können die bekannten Zugangsdaten bei weiteren Diensten ausprobieren.",
        "Andere Dienste werden erst gefährdet, wenn auch ihre eigenen Datenbanken gehackt werden."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "Passwortwiederverwendung ermöglicht Credential-Stuffing-Angriffe.",
      "quelle": {
        "name": "Bundesamt für Sicherheit in der Informationstechnik (BSI): Informationen für Verbraucherinnen und Verbraucher",
        "url": "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds03",
      "frage": "Ein Angreifer kennt dein Passwort, du hast für die Anmeldung zusätzlich einen Sicherheitsschlüssel eingerichtet. Welche Schutzwirkung ergibt sich?",
      "optionen": [
        "Die Anmeldung allein mit dem Passwort wird erschwert.",
        "Das Passwort kann grundsätzlich nicht mehr gestohlen werden.",
        "Alle Formen von Betrug und Phishing werden dadurch vollständig ausgeschlossen."
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Ein zusätzlicher Anmeldefaktor schafft eine weitere Schutzebene.",
      "quelle": {
        "name": "Bundesamt für Sicherheit in der Informationstechnik (BSI): Informationen für Verbraucherinnen und Verbraucher",
        "url": "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds04",
      "frage": "Eine Nachricht kündigt die Sperrung deines Kontos innerhalb von 24 Stunden an und fordert eine Anmeldung über einen Link. Was ist sicherer?",
      "optionen": [
        "Den Link öffnen, sofern die Webseite ein Schlosssymbol zeigt.",
        "Auf die Nachricht antworten und den Absender um Bestätigung bitten.",
        "Den Dienst unabhängig über die bekannte App oder selbst eingegebene Adresse aufrufen."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Zeitdruck und glaubwürdige Gestaltung können bei Phishing eingesetzt werden.",
      "quelle": {
        "name": "Verbraucherzentrale: Phishing",
        "url": "https://www.verbraucherzentrale.de/wissen/digitale-welt/phishing"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds05",
      "frage": "Welche Kombination von Merkmalen sollte bei einer angeblichen Banknachricht besonders misstrauisch machen?",
      "optionen": [
        "Persönliche Anrede, bekannte Bankfarben und eine vollständige Signatur allein.",
        "Zeitdruck, ungewöhnliche Absenderadresse und ein Link zu einer abweichenden Domain.",
        "Eine Mitteilung in der selbst geöffneten offiziellen Bank-App mit passender Kontoinformation."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "Phishing kann durch Zeitdruck und irreführende Absender oder Links auffallen.",
      "quelle": {
        "name": "Verbraucherzentrale: Phishing",
        "url": "https://www.verbraucherzentrale.de/wissen/digitale-welt/phishing"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds06",
      "frage": "Ein direkt an Kinder gerichteter Dienst der Informationsgesellschaft stützt seine Datenverarbeitung auf Einwilligung nach Art. 8 DSGVO. Ab welchem Alter kann ein Kind in Deutschland grundsätzlich selbst einwilligen?",
      "optionen": [
        "16 Jahre",
        "14 Jahre",
        "18 Jahre"
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Art. 8 DSGVO setzt hierfür in Deutschland grundsätzlich 16 Jahre voraus; die Regel gilt nicht pauschal für alle Datenverarbeitungen.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 8, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 8 DSGVO",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds07",
      "frage": "Welche Kombination enthält ausschließlich Angaben, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen können?",
      "optionen": [
        "Allgemeine Wettertemperatur, öffentliche Busliniennummer und anonymisierte Gesamtstatistik.",
        "Firmenlogo ohne Personenbezug, öffentliche Straßenbezeichnung und allgemeine Öffnungszeit.",
        "Name mit Geburtsdatum, persönliche Telefonnummer und erkennbares Porträtfoto."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Personenbezogene Daten beziehen sich auf identifizierte oder identifizierbare natürliche Personen.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 4 Nr. 1, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 4 Nr. 1 DSGVO",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds08",
      "frage": "Ein Websitebetreiber speichert eine dynamische IP-Adresse. Unter welcher Voraussetzung kann sie personenbezogen sein?",
      "optionen": [
        "Nur wenn die IP-Adresse für immer derselben Person zugeordnet ist.",
        "Wenn die Person unter Berücksichtigung vernünftigerweise verfügbarer Mittel bestimmbar ist.",
        "Nur wenn der Klarname direkt in der IP-Adresse gespeichert ist."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "Identifizierbarkeit hängt vom verfügbaren Zusatzwissen und den rechtlich beziehungsweise praktisch verfügbaren Mitteln ab.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 4 Nr. 1, Erwägungsgrund 30, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 4 Nr. 1 DSGVO",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds09",
      "frage": "Du möchtest ein erkennbares Porträt einer Mitschülerin öffentlich veröffentlichen. Eine gesetzliche Ausnahme liegt nicht ersichtlich vor. Was ist grundsätzlich zu klären?",
      "optionen": [
        "Eine wirksame Einwilligung oder andere tragfähige Rechtsgrundlage; bei Minderjährigen gegebenenfalls zusätzliche Voraussetzungen.",
        "Nur, ob das Foto auf öffentlichem Gelände aufgenommen wurde.",
        "Nur, ob du das Foto mit deinem eigenen Gerät aufgenommen hast."
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Das Aufnehmen und Veröffentlichen von Bildnissen berührt Rechte der abgebildeten Person.",
      "quelle": {
        "name": "Kunsturhebergesetz (KUG) §§ 22, 23, gesetze-im-internet.de",
        "url": "https://www.gesetze-im-internet.de/kunsturhg/__22.html"
      },
      "rechtsgrundlage": "§ 22 KUG",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds10",
      "frage": "Auf einem Foto eines Marktplatzes sind einzelne Personen nur unwesentliches Beiwerk zur Landschaft oder Örtlichkeit. Welche Aussage zur Veröffentlichung ist angemessen?",
      "optionen": [
        "Die Veröffentlichung ist unabhängig von Bedeutung und Kontext jeder abgebildeten Person automatisch erlaubt.",
        "Die Beiwerk-Ausnahme gilt nur, wenn auf dem Foto überhaupt keine Personen zu erkennen sind.",
        "Eine gesetzliche Beiwerk-Ausnahme kann greifen, sofern keine berechtigten Interessen verletzt werden."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Die mögliche Ausnahme nach § 23 KUG hängt unter anderem von der Rolle der Personen und ihren berechtigten Interessen ab.",
      "quelle": {
        "name": "Kunsturhebergesetz (KUG) §§ 22, 23, gesetze-im-internet.de",
        "url": "https://www.gesetze-im-internet.de/kunsturhg/__22.html"
      },
      "rechtsgrundlage": "§ 23 Abs. 1 Nr. 2 KUG",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds11",
      "frage": "Dir wird ohne erkennbares Einverständnis ein intimes Bild einer minderjährigen Mitschülerin zugeschickt. Was ist angemessen?",
      "optionen": [
        "Das Bild als Warnung an sämtliche Klassenmitglieder weiterleiten.",
        "Nicht weiterleiten oder vervielfältigen, geeignete Hilfe holen und die weitere Behandlung mit einer zuständigen Stelle klären.",
        "Das Bild ohne Zustimmung öffentlich posten, um die ursprüngliche Quelle zu finden."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "Die Weiterverbreitung kann erhebliche Persönlichkeitsrechtsverletzungen und strafrechtliche Risiken verursachen.",
      "quelle": {
        "name": "Strafgesetzbuch (StGB) § 201a, gesetze-im-internet.de",
        "url": "https://www.gesetze-im-internet.de/stgb/__201a.html"
      },
      "rechtsgrundlage": "§ 201a StGB, §§ 184b, 184c StGB",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds12",
      "frage": "Du wirst in einem sozialen Netzwerk wiederholt beleidigt und bloßgestellt. Welche Reaktion verbindet Eigenschutz und Beweissicherung?",
      "optionen": [
        "Soweit rechtlich und sicher möglich Belege sichern, melden, blockieren und Unterstützung suchen.",
        "Die Beiträge öffentlich vervielfältigen, um die Reichweite der Beleidigung zu erhöhen.",
        "Sämtliche Inhalte ohne Dokumentation löschen und grundsätzlich auf Hilfe verzichten."
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Eine sichere Dokumentation und geeignete Meldewege können helfen.",
      "quelle": {
        "name": "klicksafe.de: Sicherheit und Datenschutz im Netz (EU-Initiative)",
        "url": "https://www.klicksafe.de/"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds13",
      "frage": "Ein Unternehmen verarbeitet Daten über dich. Du möchtest wissen, welche personenbezogenen Daten und Verarbeitungsinformationen es hat. Welches DSGVO-Recht passt?",
      "optionen": [
        "Berichtigungsrecht nach Art. 16 DSGVO.",
        "Recht auf Datenübertragbarkeit nach Art. 20 DSGVO.",
        "Auskunftsrecht nach Art. 15 DSGVO."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Art. 15 DSGVO regelt die Auskunft über personenbezogene Daten und weitere Verarbeitungsinformationen.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 15, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 15 DSGVO",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds14",
      "frage": "Ein Unternehmen führt deine alte Adresse und speichert außerdem Daten, die für ihren Zweck nicht mehr benötigt werden. Welche Rechte können relevant sein?",
      "optionen": [
        "Ausschließlich Datenübertragbarkeit; Berichtigung und Löschung sind nicht vorgesehen.",
        "Berichtigung unrichtiger Daten und Löschung unter den gesetzlichen Voraussetzungen.",
        "Ausschließlich Widerruf einer Einwilligung, unabhängig von der Verarbeitungsgrundlage."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "Art. 16 und 17 DSGVO regeln Berichtigung und Löschung unter ihren jeweiligen Voraussetzungen.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 16, 17, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 16, 17 DSGVO",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds15",
      "frage": "Du widerrufst eine zuvor wirksam erteilte datenschutzrechtliche Einwilligung. Welche Wirkung hat der Widerruf grundsätzlich?",
      "optionen": [
        "Er wirkt für die Zukunft; die Rechtmäßigkeit der vorher darauf beruhenden Verarbeitung bleibt unberührt.",
        "Er macht sämtliche vorherigen Verarbeitungsvorgänge rückwirkend rechtswidrig.",
        "Er wirkt erst, wenn die verantwortliche Stelle ihn ausdrücklich genehmigt."
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Art. 7 Abs. 3 DSGVO regelt den Widerruf und seine Wirkung.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 7 Abs. 3, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 7 Abs. 3 DSGVO",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds16",
      "frage": "Du vermutest, dass ein Unternehmen deine Daten rechtswidrig verarbeitet, und möchtest eine zuständige unabhängige Stelle einschalten. Welche ist geeignet?",
      "optionen": [
        "Ausschließlich die örtliche Meldebehörde.",
        "Die Registrierungsstelle für die Internetdomain des Unternehmens.",
        "Die zuständige Datenschutzaufsichtsbehörde."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Art. 77 DSGVO sieht ein Beschwerderecht bei einer Aufsichtsbehörde vor.",
      "quelle": {
        "name": "Datenschutz-Grundverordnung (DSGVO), Art. 77, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
      },
      "rechtsgrundlage": "Art. 77 DSGVO",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds17",
      "frage": "Eine Website möchte Informationen auf deinem Endgerät speichern oder auslesen. Welche Ausnahme von der Einwilligungspflicht des § 25 TDDDG ist besonders relevant?",
      "optionen": [
        "Wenn der Websitebetreiber die Daten für personalisierte Werbung wirtschaftlich benötigt.",
        "Wenn der Zugriff für einen ausdrücklich gewünschten digitalen Dienst unbedingt erforderlich ist.",
        "Wenn der Zugriff ausschließlich für eigene Reichweitenmessung genutzt wird, unabhängig von seiner Erforderlichkeit."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "§ 25 TDDDG enthält eng begrenzte Ausnahmen, etwa für unbedingt erforderliche Zugriffe.",
      "quelle": {
        "name": "§ 25 TDDDG",
        "url": "https://www.gesetze-im-internet.de/ttdsg/__25.html"
      },
      "rechtsgrundlage": "§ 25 TDDDG",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds18",
      "frage": "Eine Taschenlampen-App verlangt Zugriff auf Kontakte, Mikrofon und Standort, obwohl keine dieser Funktionen für die Taschenlampe nötig ist. Welche Entscheidung ist sinnvoll?",
      "optionen": [
        "Nicht erforderliche Berechtigungen verweigern oder entziehen.",
        "Sämtliche Berechtigungen erteilen, wenn die App kostenlos ist.",
        "Nur die App-Symbole ausblenden, ohne Berechtigungen zu ändern."
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Datenzugriff sollte auf den erforderlichen Zweck beschränkt werden.",
      "quelle": {
        "name": "Bundesamt für Sicherheit in der Informationstechnik (BSI): Informationen für Verbraucherinnen und Verbraucher",
        "url": "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds19",
      "frage": "Du veröffentlichst Urlaubsfotos in Echtzeit mit öffentlicher Standortangabe. Welche Information kann dadurch preisgegeben werden?",
      "optionen": [
        "Nur das verwendete Smartphone-Modell, nicht dein Standort.",
        "Ausschließlich die ungefähre Auflösung der veröffentlichten Bilder.",
        "Dein momentaner Aufenthaltsort und möglicherweise deine Abwesenheit von zu Hause."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Standortinformationen können Rückschlüsse auf Aufenthaltsort und Abwesenheit ermöglichen.",
      "quelle": {
        "name": "klicksafe.de: Sicherheit und Datenschutz im Netz (EU-Initiative)",
        "url": "https://www.klicksafe.de/"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds20",
      "frage": "Ein unbekannter Kontakt im Spiele-Chat verlangt deine Wohnadresse und ein persönliches Foto. Was ist angemessen?",
      "optionen": [
        "Die Wohnadresse nennen, wenn die andere Person ebenfalls einen Namen angibt.",
        "Daten nicht preisgeben, bei Bedarf blockieren, melden und Unterstützung suchen.",
        "Ein Foto mit sichtbaren Ortsinformationen statt der Adresse senden."
      ],
      "richtig": [
        1
      ],
      "erklaerung": "Unbekannte Kontakte können persönliche Daten missbrauchen; vorsichtiger Umgang ist wichtig.",
      "quelle": {
        "name": "klicksafe.de: Sicherheit und Datenschutz im Netz (EU-Initiative)",
        "url": "https://www.klicksafe.de/"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds21",
      "frage": "Ein Hersteller veröffentlicht ein Update, das eine bekannte Sicherheitslücke schließt. Warum ist die Installation sinnvoll?",
      "optionen": [
        "Sie kann das Risiko einer Ausnutzung der behobenen Schwachstelle verringern.",
        "Sie garantiert den Schutz gegen alle künftigen Schwachstellen.",
        "Sie wirkt ausschließlich auf die optische Darstellung des Programms."
      ],
      "richtig": [
        0
      ],
      "erklaerung": "Sicherheitsupdates beheben bekannte Schwachstellen, ohne vollständigen Schutz zu garantieren.",
      "quelle": {
        "name": "Bundesamt für Sicherheit in der Informationstechnik (BSI): Informationen für Verbraucherinnen und Verbraucher",
        "url": "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "A",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    },
    {
      "id": "ds22",
      "frage": "Du veröffentlichst einen Beitrag und löschst ihn wenige Sekunden später. Welche Aussage zu den Daten ist richtig?",
      "optionen": [
        "Die Löschung entfernt zwangsläufig sämtliche Kopien bei anderen Personen.",
        "Die Plattform kann eine Kopie erst anfertigen, nachdem ein Beitrag länger als eine Minute sichtbar war.",
        "Andere können den Beitrag bereits gespeichert, kopiert oder weitergeleitet haben."
      ],
      "richtig": [
        2
      ],
      "erklaerung": "Ein veröffentlichter Inhalt lässt sich nicht zuverlässig aus allen fremden Kopien entfernen.",
      "quelle": {
        "name": "klicksafe.de: Sicherheit und Datenschutz im Netz (EU-Initiative)",
        "url": "https://www.klicksafe.de/"
      },
      "rechtsgrundlage": "–",
      "pruefstatus": "B",
      "typ": "wahl",
      "schwierigkeit": "anwendung"
    }
  ]
};
