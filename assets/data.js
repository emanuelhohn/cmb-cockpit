/* ENTWURF – alle Termine, Links und Kontakte sind erfundene Beispieldaten.
   Hier wird später gepflegt bzw. die echte Datenquelle angeschlossen. */
window.COCKPIT = {
  // Externe Plattformen
  schulnetzUrl: "https://www.schul-netz.com/muristalden/",

  // Spuren der Startseite. Eine weitere Spur = eine weitere Zeile hier.
  lanes: [
    { id: "vs", short: "VS", name: "Volksschule", page: "vs.html",
      // Stufen = eigene Zeitstrahlen auf der Abteilungsseite
      subs: [
        { id: "k16", name: "1.–6. Klasse" },
        { id: "k79", name: "7.–9. Klasse" },
        { id: "hik", name: "HIK" }
      ] },
    { id: "gym", short: "GYM", name: "Gymnasium", page: "gym.html",
      subs: [
        { id: "indigym", name: "IndiGym" },
        { id: "gym1", name: "GYM 1" },
        { id: "gym2", name: "GYM 2" },
        { id: "gym3", name: "GYM 3" },
        { id: "gym4", name: "GYM 4" }
      ] }
  ],

  // Ferien (für alle Spuren)
  holidays: [
    { name: "Herbstferien",    from: "2026-09-28", to: "2026-10-16" },
    { name: "Winterferien",    from: "2026-12-28", to: "2027-01-08" },
    { name: "Sportwoche",      from: "2027-02-08", to: "2027-02-12" },
    { name: "Frühlingsferien", from: "2027-04-12", to: "2027-04-23" },
    { name: "Sommerferien",    from: "2027-07-05", to: "2027-08-13" }
  ],

  // Termine: lane, date (JJJJ-MM-TT), optional sub (Stufe; ohne sub = ganze Abteilung), end, time, place, links
  events: [
    // ---------- Wichtige Ereignisse (important: true = farblich hervorgehoben) ----------
    { lane: "vs",  date: "2026-12-07", end: "2026-12-11", title: "Weihnachtswoche", important: true, links: [{ label: "Wochenprogramm", url: "#" }] },
    { lane: "vs",  date: "2027-12-13", end: "2027-12-17", title: "Weihnachtswoche", important: true },
    { lane: "gym", date: "2026-09-07", end: "2026-09-11", title: "Sonderwoche", important: true },
    { lane: "gym", date: "2026-09-14", end: "2026-09-18", title: "Sonderwoche", important: true },
    { lane: "gym", date: "2027-03-08", end: "2027-03-12", title: "Sonderwoche", important: true, links: [{ label: "Wochenprogramm", url: "#" }] },
    { lane: "gym", date: "2027-06-28", end: "2027-07-02", title: "Sonderwoche", important: true },
    { lane: "gym", date: "2027-09-13", end: "2027-09-17", title: "Sonderwoche", important: true },
    { lane: "gym", date: "2027-09-20", end: "2027-09-24", title: "Sonderwoche", important: true },

    // ---------- Volksschule ----------
    { lane: "vs", sub: "k16", date: "2026-11-24", title: "Elternabend 5./6. Klasse", time: "19:00", place: "Aula", links: [{ label: "Einladung", url: "#" }] },
    { lane: "vs", date: "2026-12-01", title: "Kollegiumskonferenz VS", time: "16:30", place: "Zimmer 12", links: [{ label: "Traktanden", url: "#" }] },
    { lane: "vs", sub: "k16", date: "2026-12-04", title: "Samichlaus 1.–4. Klasse", time: "10:00" },
    { lane: "vs", sub: "k79", date: "2026-12-08", end: "2026-12-11", title: "Standortgespräche Sek I", links: [{ label: "Gesprächsbogen", url: "#" }, { label: "Zeitplan", url: "#" }] },
    { lane: "vs", date: "2026-12-10", title: "Weiterbildung Begleitetes Lernen", time: "16:15", place: "Mediothek" },
    { lane: "vs", sub: "k16", date: "2026-12-14", title: "Adventssingen", time: "08:15", place: "Innenhof" },
    { lane: "vs", date: "2026-12-15", title: "Abgabe Zwischenberichte", time: "bis 17:00", links: [{ label: "Vorlage", url: "#" }] },
    { lane: "vs", date: "2026-12-17", title: "Weihnachtsfeier VS", time: "17:30", place: "Aula", links: [{ label: "Ablauf", url: "#" }, { label: "Helferliste", url: "#" }] },
    { lane: "vs", date: "2026-12-24", title: "Letzter Schultag, Schulschluss am Mittag" },
    { lane: "vs", date: "2027-01-11", title: "Schulbeginn nach Stundenplan" },
    { lane: "vs", date: "2027-01-12", title: "Kollegiumskonferenz VS", time: "16:30", place: "Zimmer 12", links: [{ label: "Traktanden", url: "#" }] },
    { lane: "vs", sub: "k16", date: "2027-01-14", title: "Infoabend Übertritt Sek I", time: "19:00", place: "Aula", links: [{ label: "Präsentation", url: "#" }] },
    { lane: "vs", sub: "k16", date: "2027-01-19", end: "2027-01-22", title: "Elterngespräche 1.–4. Klasse", links: [{ label: "Terminliste", url: "#" }] },
    { lane: "vs", sub: "k79", date: "2027-01-27", title: "Schneesporttag", place: "Wiriehorn", links: [{ label: "Programm", url: "#" }, { label: "Notfallblatt", url: "#" }] },
    { lane: "vs", date: "2027-01-29", title: "Semesterende, Beurteilungsberichte", links: [{ label: "Anleitung", url: "#" }] },
    { lane: "vs", sub: "k16", date: "2027-02-04", title: "Fasnachtsumzug 1.–6. Klasse", time: "14:00" },
    { lane: "vs", date: "2027-02-16", title: "Kollegiumskonferenz VS", time: "16:30", place: "Zimmer 12" },
    { lane: "vs", date: "2027-02-25", title: "Besuchstag", time: "ganzer Tag", links: [{ label: "Infobrief Eltern", url: "#" }] },
    { lane: "vs", sub: "k16", date: "2027-03-02", title: "Übertrittsentscheide 6. Klasse", links: [{ label: "Formular", url: "#" }] },
    { lane: "vs", sub: "k79", date: "2027-03-09", end: "2027-03-12", title: "Projektwoche", links: [{ label: "Projektliste", url: "#" }, { label: "Raumplan", url: "#" }] },
    { lane: "vs", sub: "k79", date: "2027-03-18", title: "Elternabend 9. Schuljahr Plus", time: "19:00", place: "Aula" },
    { lane: "vs", date: "2027-03-24", title: "Schulinterne Weiterbildung (unterrichtsfrei)", time: "08:30", place: "Aula", links: [{ label: "Programm", url: "#" }] },

    // ---------- Gymnasium ----------
    { lane: "gym", date: "2026-11-26", title: "Infoabend Gymnasium", time: "19:00", place: "Aula", links: [{ label: "Präsentation", url: "#" }] },
    { lane: "gym", date: "2026-12-02", title: "Fachschaftskonferenzen", time: "16:30" },
    { lane: "gym", sub: "gym3", date: "2026-12-07", title: "Abgabe Konzept Maturaarbeit", links: [{ label: "Leitfaden", url: "#" }] },
    { lane: "gym", date: "2026-12-09", title: "Gesamtkonferenz GYM", time: "16:30", place: "Aula", links: [{ label: "Traktanden", url: "#" }] },
    { lane: "gym", sub: "gym4", date: "2026-12-11", title: "Probematur Mathematik", time: "08:00–12:00", place: "Turnhalle", links: [{ label: "Aufsichtsplan", url: "#" }] },
    { lane: "gym", date: "2026-12-14", title: "Noteneingabe Schulnetz", time: "bis 12:00", links: [{ label: "Anleitung", url: "#" }] },
    { lane: "gym", date: "2026-12-16", title: "Notenkonferenzen", time: "13:30", place: "Zimmer 31", links: [{ label: "Zeitplan", url: "#" }] },
    { lane: "gym", date: "2026-12-17", title: "Weihnachtskonzert", time: "19:30", place: "Aula" },
    { lane: "gym", date: "2026-12-24", title: "Letzter Schultag, Schulschluss am Mittag" },
    { lane: "gym", date: "2027-01-11", title: "Schulbeginn nach Stundenplan" },
    { lane: "gym", date: "2027-01-13", title: "Gesamtkonferenz GYM", time: "16:30", place: "Aula", links: [{ label: "Traktanden", url: "#" }] },
    { lane: "gym", sub: "gym4", date: "2027-01-15", title: "Abgabe Maturaarbeiten", time: "bis 12:00", place: "Sekretariat", links: [{ label: "Abgabeformular", url: "#" }] },
    { lane: "gym", sub: "gym1", date: "2027-01-20", title: "Infoabend zweisprachige Matura", time: "19:00", place: "Aula" },
    { lane: "gym", sub: "gym2", date: "2027-01-25", end: "2027-01-29", title: "Studienwoche", links: [{ label: "Wochenplan", url: "#" }, { label: "Begleitpersonen", url: "#" }] },
    { lane: "gym", date: "2027-02-01", title: "Semesterbeginn, neue Stundenpläne", links: [{ label: "Stundenpläne", url: "#" }] },
    { lane: "gym", date: "2027-02-03", title: "Zeugniskonferenz", time: "13:30", place: "Zimmer 31" },
    { lane: "gym", sub: "gym4", date: "2027-02-18", end: "2027-02-19", title: "Präsentationen Maturaarbeiten", links: [{ label: "Raum- und Zeitplan", url: "#" }] },
    { lane: "gym", date: "2027-02-24", title: "Fachschaftskonferenzen", time: "16:30" },
    { lane: "gym", date: "2027-03-01", title: "Anmeldeschluss Aufnahmeprüfung" },
    { lane: "gym", date: "2027-03-08", end: "2027-03-09", title: "Aufnahmeprüfungen", place: "Turnhalle", links: [{ label: "Aufsichtsplan", url: "#" }, { label: "Korrekturplan", url: "#" }] },
    { lane: "gym", date: "2027-03-17", title: "Gesamtkonferenz GYM", time: "16:30", place: "Aula" },
    { lane: "gym", sub: "gym1", date: "2027-03-25", title: "Elternabend GYM1", time: "19:00", place: "Aula", links: [{ label: "Einladung", url: "#" }] },
    // ---------- Stufen-Termine (Beispiele) ----------
    { lane: "vs", sub: "k79", date: "2026-12-14", end: "2026-12-16", title: "Schnuppertage 8. Klasse", links: [{ label: "Einsatzliste", url: "#" }] },
    { lane: "vs", sub: "k79", date: "2026-12-22", title: "Bewerbungstraining 9. Klasse", time: "13:30", place: "Zimmer 21" },
    { lane: "vs", sub: "k16", date: "2026-12-23", title: "Krippenspiel 1.–3. Klasse", time: "10:15", place: "Aula" },
    { lane: "vs", sub: "hik", date: "2026-12-15", end: "2026-12-16", title: "Förderplanungsgespräche", links: [{ label: "Förderplan-Vorlage", url: "#" }] },
    { lane: "vs", sub: "hik", date: "2026-12-22", title: "Austausch mit Klassenlehrpersonen", time: "16:15", place: "Zimmer 5" },
    { lane: "vs", sub: "hik", date: "2027-01-13", title: "Fallbesprechung", time: "16:15", place: "Zimmer 5" },
    { lane: "vs", sub: "hik", date: "2027-01-26", end: "2027-01-28", title: "Standortgespräche", links: [{ label: "Gesprächsbogen", url: "#" }] },
    { lane: "vs", sub: "hik", date: "2027-02-17", title: "Fallbesprechung", time: "16:15", place: "Zimmer 5" },
    { lane: "gym", sub: "indigym", date: "2026-12-15", end: "2026-12-17", title: "Lerncoaching-Gespräche", links: [{ label: "Terminliste", url: "#" }] },
    { lane: "gym", sub: "indigym", date: "2026-12-22", title: "Planungssitzung Team", time: "16:30", place: "Zimmer 14" },
    { lane: "gym", sub: "indigym", date: "2027-01-12", end: "2027-01-14", title: "Standortbestimmung", links: [{ label: "Raster", url: "#" }] },
    { lane: "gym", sub: "indigym", date: "2027-01-21", title: "Infoabend IndiGym", time: "19:00", place: "Aula" },
    { lane: "gym", sub: "gym1", date: "2026-12-16", title: "Klassenstunde Schwerpunktfachwahl", time: "11:15" },
    { lane: "gym", sub: "gym1", date: "2027-01-22", title: "Abgabe Schwerpunktfachwahl", links: [{ label: "Wahlformular", url: "#" }] },
    { lane: "gym", sub: "gym2", date: "2026-12-15", title: "Exkursion Naturhistorisches Museum", time: "13:00", links: [{ label: "Programm", url: "#" }] },
    { lane: "gym", sub: "gym2", date: "2027-01-14", title: "Infoanlass Sprachaufenthalt", time: "17:00", place: "Aula" },
    { lane: "gym", sub: "gym3", date: "2026-12-17", title: "Infoanlass Themenwahl Maturaarbeit", time: "15:15", place: "Aula", links: [{ label: "Leitfaden", url: "#" }] },
    { lane: "gym", sub: "gym3", date: "2027-01-19", title: "Studien- und Berufsberatung", time: "ganzer Tag" },
    { lane: "gym", sub: "gym4", date: "2026-12-22", title: "Probematur Deutsch", time: "08:00–12:00", place: "Turnhalle", links: [{ label: "Aufsichtsplan", url: "#" }] },
    { lane: "gym", sub: "gym4", date: "2027-01-12", title: "Anmeldung Maturaprüfungen", time: "bis 17:00", links: [{ label: "Anmeldeformular", url: "#" }] }
  ],

  // Abteilungs-Cockpits: Linklisten auf die wichtigsten Orte + Kontakte
  depts: {
    vs: {
      intro: "Alles für Lehrpersonen und Personal der Volksschule: Termine, Ablageorte und Ansprechpersonen.",
      // Wöchentliche Info-Mail: day = Wochentag (1 = Montag … 5 = Freitag)
      weekly: { title: "Freitagsinfos", singular: "Freitagsinfo", day: 5 },
      todos: [
        { id: "vs-berichte", title: "Beurteilungsberichte 1. Semester abgeben", due: "2027-01-29" },
        { id: "vs-verlegung", title: "Schulverlegungen anmelden", due: "2027-03-05" },
        { id: "vs-material", title: "Materialbestellung Schuljahr 2027/28", due: "2027-05-14" },
        { id: "vs-qm", title: "Abgabe Q-Management", due: "2027-06-30" }
      ],
      topics: [],
      linkGroups: [
        { title: "Ablage SharePoint", links: ["Jahresplanung", "Konferenzprotokolle", "Vorlagen und Formulare", "Beurteilung und Berichte", "Elternkommunikation"] },
        { title: "Teams", links: ["Team Kollegium VS", "Team Zyklus 1 und 2", "Team Sek I", "Team Tagesschule"] },
        { title: "Häufig gebraucht", links: ["Absenzmeldung", "Raumreservation", "Spesenformular", "Stellvertretung organisieren", "Materialbestellung"] }
      ],
      contacts: [
        { role: "Schulleitung VS", name: "Vorname Name", info: "T 031 000 00 01" },
        { role: "Sekretariat VS", name: "Vorname Name", info: "T 031 000 00 02" },
        { role: "ICT-Support", name: "Vorname Name", info: "support@example.ch" }
      ]
    },
    gym: {
      intro: "Alles für Lehrpersonen und Personal des Gymnasiums: Termine, Ablageorte und Ansprechpersonen.",
      weekly: { title: "Montagsinfos", singular: "Montagsinfo", day: 1 },
      todos: [
        { id: "gym-noten", title: "Semesternoten im Schulnetz eintragen", due: "2027-01-22" },
        { id: "gym-mab", title: "Betreuungsvereinbarungen Maturaarbeit", due: "2027-02-12" },
        { id: "gym-tub", title: "Fachschaftsaufträge TUB", due: "2027-04-30" },
        { id: "gym-qm", title: "Abgabe Q-Management", due: "2027-06-30" }
      ],
      // Bereiche mit eigener Seite (Unternavigation). match = Termine, die auf der Seite erscheinen
      topics: [
        { id: "digitales-pruefen", title: "Digitales Prüfen", intro: "Anleitungen, Geräte und Support für digitale Prüfungen.",
          links: ["Anleitung für Lehrpersonen", "Checkliste Prüfungstag", "Geräte und Räume reservieren", "Störung melden"] },
        { id: "pruefungswochen", title: "Prüfungswochen", intro: "Pläne und Unterlagen zu den Prüfungswochen.", match: "Prüfung|Probematur",
          links: ["Prüfungsplan", "Aufsichtsplan", "Raumzuteilung", "Reglement"] },
        { id: "maturaarbeiten", title: "Maturaarbeiten", intro: "Leitfaden, Termine und Formulare für die Betreuung von Maturaarbeiten.", match: "Maturaarbeit",
          links: ["Leitfaden", "Terminplan", "Bewertungsraster", "Betreuungsvereinbarung"] },
        { id: "sonderwochen", title: "Sonderwochen", intro: "Programme und Organisation der Sonderwochen.", match: "Sonderwoche|Studienwoche",
          links: ["Wochenprogramme", "Anmeldung Angebote", "Budget und Spesen", "Notfallblatt"] },
        // TUB hat eine eigene Seite (Geflecht aus dem Projekt «TUB Dashboard»)
        { id: "tub", title: "TUB", href: "tub.html" },
        { id: "portfolio", title: "Portfolio", match: "Portfolio",
          intro: "Das Portfolio sammelt fachunabhängige Kompetenzen und besondere Ereignisse, ähnlich wie Achievements. Eine eigene App zum Zusammenstellen ist für später vorgesehen.",
          links: ["Konzept Portfolio", "Übersicht der Kompetenzen", "Beispiel-Portfolio", "Vorlagen"] }
      ],
      linkGroups: [
        { title: "Ablage SharePoint", links: ["Jahresplanung", "Konferenzprotokolle", "Maturaarbeit: Leitfaden und Formulare", "Prüfungspläne", "Reglemente"] },
        { title: "Teams", links: ["Team Kollegium GYM", "Team Klassenlehrpersonen", "Fachschaften", "Team Maturaprüfungen"] },
        { title: "Häufig gebraucht", links: ["Absenzmeldung", "Raumreservation", "Spesenformular", "Exkursion anmelden", "Noteneingabe Schulnetz"] }
      ],
      contacts: [
        { role: "Rektorat GYM", name: "Vorname Name", info: "T 031 000 00 11" },
        { role: "Sekretariat GYM", name: "Vorname Name", info: "T 031 000 00 12" },
        { role: "ICT-Support", name: "Vorname Name", info: "support@example.ch" }
      ]
    }
  }
};
