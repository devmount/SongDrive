## Einleitung

SongDrive ist ein Werkzeug für Musiker, die regelmäßig Songs aufführen. Es wurde entwickelt, um die Möglichkeit zu haben, selbst eine Songdatenbank aufzubauen - mit einer übersichtlichen Darstellung von Songs für verschiedene Anwendungsfälle, z.B:

- schnelles Finden von Songs zum spontanen Spielen
- Transponieren von Songs und Exportieren von Liedblättern als PDF
- Erstellen von Setlisten mit minimalem Aufwand und anpassbaren Tonarten der Songs
- Präsentation von Setlisten in verschiedenen Modi sowohl für den Künstler als auch für das Publikum

### Funktionen

SongDrive verfügt über eine Vielzahl von Funktionen, die den Künstler bei der Vorbereitung und während des Auftritts unterstützen:

- Erstellen, Bearbeiten und Löschen von Songs und Setlisten
- Viewport-optimierte Vollbildansicht für einen einzelnen Song (kein Scrollen erforderlich, aber mindestens ein 10-Zoll-Bildschirm empfohlen)
- Umschalten der Songsprache, wenn der Song in mehreren Sprachen verfügbar ist
- Echtzeit-Volltextsuche für Songs und Setlisten und Filterung der Listen nach Tags, Tonart, Sprache und mehr
- Echtzeit-Transponieren der Tonart und Speichern der benutzerdefinierten Tonart pro Setlist
- Ändern der Reihenfolge von Songs in Setlisten per Drag & Drop
- Hinzufügen von Folien mit eigenem Text zu Setlisten, z.B. für Ansagen oder Lesungen
- Erstellen privater Setlisten, die nur für Dich sichtbar sind
- Viewport-optimierte Präsentationsansicht für Setlisten, mit Synchronisation und Fernsteuerung anderer Geräte
- Exportieren von Songs, Setlisten und Liedblättern als PDF, Text und in Formaten für SongBeamer, OpenLP und OpenLyrics
- Melden der Songs einer Setlist an CCLI
- Tastaturkürzel für Navigation und Aktionsbuttons

SongDrive befindet sich aktiv in Entwicklung und es kommen immer wieder weitere Funktionen hinzu. Im [öffentlichen Repository auf GitHub](https://github.com/devmount/SongDrive/issues?q=is%3Aissue+is%3Aopen+label%3Afeature) können geplante Funktionen eingesehen werden.

### Mithelfen

Feedback und Beiträge sind erwünscht! Du kannst mithelfen SongDrive zu verbessern, indem Du Fehler meldest, Verbesserungen vorschlägst oder direkt zur Codebasis oder dieser Dokumentation beiträgst. Details findest Du in den [Beitragsrichtlinien auf GitHub](https://github.com/devmount/SongDrive/blob/main/.github/CONTRIBUTING.md).

## Loslegen

Wenn Du SongDrive kennenlernen möchtest und dafür Teil einer bestehenden SongDrive-Installation werden willst, benötigst Du zunächst eine Einladung von einem Administrator. Dieser kann Dir einen Einladungslink schicken, über den Du ein neues Benutzerkonto mit Namen, Emailadresse und Passwort anlegen kannst. Sobald Du registriert bist, kannst Du dich anmelden und SongDrive mit den Berechtigungen deiner zugewiesenen Rolle nutzen.

### Voraussetzungen

Um SongDrive nutzen zu können, sollten die folgenden Voraussetzungen erfüllt sein:

- Moderner Browser (SongDrive funktioniert am besten in Firefox, Opera und Chrome)
- Internetverbindung beim Start von SongDrive
- Gerät mit einem Bildschirm von mindestens 10" und FHD-Auflösung (empfohlen)

SongDrive ist responsiv und funktioniert auch auf kleineren Bildschirmen, allerdings sind einige Funktionen (z.B. der Präsentationsmodus) speziell für die Darstellung des kompletten Songs ausgelegt, um das Scrollen während der Aufführung zu vermeiden. Das funktioniert am besten auf größeren Bildschirmen.

### Installation

SongDrive ist eine Open Source Software und ist absolut für Self-Hosting gemacht. Um SongDrive auf dem eigenen Server einzurichten, beachte bitte die Installationshinweise im [README](https://github.com/devmount/SongDrive/blob/main/README.md) für Frontend und Backend.

## Benutzerrollen

SongDrive verfügt über eine Rollen- und Rechteverwaltung. Die folgenden Rollen sind implementiert:

- **A**dministrator
- **E**ditor
- **P**erformer
- **B**eobachter

Diese Rollen haben die folgenden Privilegien:

| A | E | P | B |                                                                       |
|---|---|---|---|-----------------------------------------------------------------------|
|   | x | x | x | Dashboard, Song- und Setlistübersicht einsehen                        |
|   | x | x | x | Songansicht (präsentieren, transponieren, exportieren)                |
|   | x | x | x | Setlistansicht (präsentieren, kopieren, exportieren)                  |
|   | x | x | x | Private Setlisten erstellen                                           |
|   | x | x |   | Öffentliche Setlisten erstellen                                       |
|   | x | x | x | Eigene Setlisten bearbeiten, synchronisieren und löschen              |
|   | x | x |   | Öffentliche Setlisten bearbeiten und synchronisieren                  |
|   | x |   |   | Setlisten anderer Benutzer löschen                                    |
|   | x |   |   | Songs erstellen, bearbeiten und löschen                               |
| x |   |   |   | Benutzer verwalten (Einladungen, Rollen, Passwort-Links)              |

Ein Benutzer kann mehrere Rollen haben. Die Rolle *Administrator* umfasst nur die Benutzerverwaltung, die in der Amberbase Nutzerverwaltung stattfindet. Um in SongDrive mit Songs und Setlisten zu arbeiten, benötigen Administratoren zusätzlich eine der anderen Rollen.

Private Setlisten sind unabhängig von der Rolle nur für den Benutzer sichtbar, der sie erstellt hat. Die verfügbaren Song-Tags und Songsprachen sind vorgegeben und können in SongDrive nicht geändert werden.

## Verwendung

SongDrive bietet auf der linken Seite (mobil rechts) ein Hauptmenü, über das man zu allen Hauptseiten gelangt, wie dem Dashboard, der Übersicht aller Songs und Setlisten, der Profilseite sowie der Übersicht der Tastaturkürzel und dieser Dokumentation.

### Dashboard

Das [Dashboard](/) ist die Startseite, die alle wichtigen Informationen auf einen Blick in verschiedenen Widgets darstellt, z.B.:

- Zahlen über verfügbare und gespielte Songs, Setlisten und Songsprachen
- kürzlich geplante Setlisten
- Beliebteste Songs (basierend auf der Anzahl der Setlisten, die die Songs enthalten) generell und pro Jahr

Es bietet auch nützliche Tools wie Zufallssongs und Grafiken über die Anzahl der gespielten Songs pro Jahr oder die Anzahl der gespielten Setlisten pro Wochentag.

### Songs

Der Menüpunkt [Songs](/songs) bietet eine Liste aller in SongDrive verfügbaren Songs. Oben steht eine Listennavigation zur Verfügung sowie die Möglichkeit, die Liste durch Klick auf die Spaltenüberschriften zu sortieren. Die Liste kann auch in Echtzeit durchsucht (Titel, Untertitel und Volltext) und nach Autoren, Tag, Sprache, Jahr oder Tonart gefiltert werden.

Per Klick auf einen Song öffnet sich die Songansicht mit Songtext, Akkorden und einer Werkzeugleiste am oberen Rand, welche folgende Funktionen bietet (je nach Rolle und Bildschirmgröße befinden sich einige davon im Menü am Ende der Werkzeugleiste):

- *Sprachauswahl*: Zeigt Schaltflächen für alle Sprachen an, für die eine Übersetzung des aktuellen Songs existiert. Jede Übersetzung ist ein eigenständiger Song in SongDrive, welcher im Bearbeitungsdialog zugeordnet werden kann.
- *Tonart*: Transponiert den Song nach oben oder unten oder setzt ihn auf die Originaltonart zurück.
- *Akkorde*: Akkorde ein- und ausblenden. Wenn Akkorde angezeigt werden, wird der Song in einer dicktengleichen Schrift gesetzt, um Akkorde und Text korrekt auszurichten. Wenn die Akkorde ausgeblendet sind, wird der Text in einer größeren serifenlosen Schriftart angezeigt. Diese Option wirkt sich auch auf die Präsentationsansicht sowie den Text- und PDF-Export aus.
- *Präsentieren*: Öffnet den Song im Präsentationsmodus, der für den Viewport optimiert ist. Dabei wird die Schriftgröße soweit maximiert, dass immer noch der ganze Song angezeigt wird, um zu verhindern, dass beim Aufführen des Songs gescrollt werden muss. Der Bildschirm bleibt während der Präsentation an, sofern der Browser dies unterstützt.
- *Download*: Exportiert den Song in einem dieser Formate:
  - *Text-Datei [.txt]*: Songtext und Akkorde in der aktuellen Tonart
  - *OpenLyrics-Datei [.xml]*: [OpenLyrics](https://docs.openlyrics.org)-Format mit Akkorden in der Originaltonart
  - *SongBeamer-Datei [.sng]*: Nur der Songtext, kann auch von OpenLP gelesen werden
  - *PDF-Datei [.pdf]*: Liedblatt mit Songtext und Akkorden in der aktuellen Tonart
- *Bearbeiten*: Öffnet den Bearbeitungsdialog zum Aktualisieren der Songdaten.
- *Duplizieren*: Öffnet den Neuer-Song-Dialog und befüllt ihn mit den aktuellen Songdaten.
- *Löschen*: Löscht den aktuellen Song. Dies kann nicht rückgängig gemacht werden.

Wenn du einen Song aus einer Setlist heraus öffnest, wird er in der Tonart angezeigt, die für diese Setlist eingestellt ist. Von dort aus kannst du auch zum vorherigen und nächsten Song der Setlist wechseln.

Neben dem Songtext können im Bearbeitungsdialog weitere Informationen wie Autoren, Herausgeber oder eine YouTube ID angegeben werden. Die *CCLI*-Nummer und der *Lizenztyp* werden für die CCLI-Liedmeldung von Setlisten verwendet: Setze den Lizenztyp auf *Gemeinfrei* für Songs, die nicht gemeldet werden müssen.

#### Song-Syntax

Wenn ein Benutzer mindestens die Rolle *Editor* hat, kann dieser über den entsprechenden Button (+) neben dem Menüpunkt *Songs* neue Songs hinzufügen. Um einen Song hinzuzufügen oder zu bearbeiten, muss der Songtext und die Akkorde in SongDrives simplem Song-Syntax-Format angegeben werden.

Die Notation der Songtexte und Akkorde folgt dieser einfachen Regel: Was eingegeben wird, wird auch angezeigt. Füge einfach die **Textzeilen mit den entsprechenden Akkorden über der genauen Silbe** ein. Eine exakte Ausrichtung ist möglich, da SongDrive eine dicktengleiche Schrift für die Darstellung von Liedtexten und Akkorden verwendet. Hänge **zwei Leerzeichen** am Ende jeder Akkordzeile an, damit diese vom System korrekt als Akkordzeilen erkannt werden.

Zusätzlich zum Text und zu den Akkorden können die verschiedenen Songabschnitte mit Markern gekennzeichnet werden. Ein Marker beginnt mit **zwei Bindestrichen, gefolgt von einem Buchstaben**, der den Songabschnitt angibt (z.B. *c* für *Chorus*). Die folgende Tabelle zeigt alle verfügbaren Marker:

| Marker | Beschreibung |
| ------ | ------------ |
| `--v`  | Strophe      |
| `--p`  | Prechorus    |
| `--c`  | Chorus       |
| `--b`  | Bridge       |
| `--i`  | Intro        |
| `--m`  | Mitro        |
| `--o`  | Outro        |

Jedem Songabschnitt kann eine Nummer zu Aufzählung hinzugefügt werden, z.B. `--v1` und `--v2` für zwei verschiedene Strophen. Die Nummern werden aktuell in SongDrive nur für Strophen angezeigt, können aber auch auf alle anderen Songabschnittsmarker angewendet werden. Vor einem Marker sollte immer ein Zeilenumbruch stehen.

Beispiel mit drei verschiedenen Songabschnitten:

```songdrive
--v
 G             C  
Das ist die Strophe
D            G  
Einfach ein Beispieltext

--c
D            C  
Das ist der Refrain
D            C       G  
Einfach ein Beispieltext

--b
 Em  
Das ist die Bridge
C            D  
Einfach ein Beispieltext
```

Beispiel eines Songs mit zwei Strophen:

```songdrive
--v1
  G       G7        C        G  
Amazing grace how sweet the sound
               G7         D D7  
That saved a wretch like me
  G         G7       C      G  
I once was lost but now am found
      Em       D     G  
Was blind but now I see

--v2
        G         G7        C        G  
'Twas grace that taught my heart to fear
              G7      D    D7  
And grace my fears relieved
      G       G7        C      G  
How precious did that grace appear
     Em     D       G  
The hour I first believed
```

> **TIP**  
> Versuche, wenn es der Platz erlaubt, für jede Textzeile auch eine Akkordzeile anzugeben (keine Akkordzeilen für Teile mit denselben Akkorden auslassen, z.B. für die zweite Strophe). Ziel ist es, dem Liedinterpreten das Spielen des Liedes so einfach wie möglich zu machen.

Und das war's - mit dieser bewusst einfach lesbaren Song-Syntax bist du bereit, deine eigenen Songs zu SongDrive hinzuzufügen.

### Setlisten

Der Menüpunkt [Setlisten](/setlists) bietet eine Liste aller in SongDrive verfügbaren Setlisten. Oben steht eine Listennavigation zur Verfügung sowie die Möglichkeit, die Liste durch Klick auf die Spaltenüberschriften zu sortieren. Die Liste kann auch in Echtzeit nach Sync-Status, Datum, Sichtbarkeit, Titel, Ersteller oder Anzahl der Songs gefiltert werden.

Per Klick auf eine Setlist öffnet sich die Setlistansicht, die die aktuelle Liste der Songs und Folien und eine Werkzeugleiste am oberen Rand zeigt, welche folgende Funktionen bietet (je nach Rolle und Bildschirmgröße befinden sich einige davon im Menü am Ende der Werkzeugleiste):

- *Synchronisieren*: Aktiviert die Synchronisation der Setlist-Präsentation, siehe Abschnitt *Präsentation und Synchronisation* weiter unten.
- *Akkorde*: Akkorde in der Präsentationsansicht und in exportierten Liedblättern ein- und ausblenden.
- *Präsentieren*: Öffnet die Setlist im Präsentationsmodus.
- *Öffnen*: Öffnet die Setlist in einem neuen Browser-Tab.
- *Kopieren*: Kopiert die Liste der Songs als reinen Text, als [Markdown](https://daringfireball.net/projects/markdown/) oder im [Slack-Format](https://get.slack.help/hc/en-us/articles/202288908-Format-your-messages) in die Zwischenablage.
- *Download*: Exportiert die Setlist in einem dieser Formate:
  - *Liste als PDF* oder *Liste als TXT*: Die Liste der Songs mit ihren Tonarten
  - *Liedzettel als PDF* oder *Liedzettel als TXT*: Die Liedblätter aller Songs in einer einzelnen Datei. Im PDF beginnt jeder Song auf einer neuen Seite.
  - *OpenLP Service [.osz]*: Eine Ablaufdatei zum Öffnen mit [OpenLP](https://openlp.org)
- *Bearbeiten*: Öffnet den Bearbeitungsdialog zum Aktualisieren der Setlistdaten.
- *Duplizieren*: Öffnet den Neue-Setlist-Dialog und befüllt ihn mit den aktuellen Setlist-Daten.
- *Folie hinzufügen*: Fügt der Setlist eine Folie mit eigenem Text hinzu.
- *CCLI-Liedmeldung*: Öffnet die CCLI-Website zur Liedmeldung in einem neuen Tab, mit allen Songs dieser Setlist, die eine CCLI-Nummer haben und nicht gemeinfrei sind. Nur verfügbar, wenn es mindestens einen solchen Song gibt.
- *Löschen*: Löscht die aktuelle Setlist. Dies kann nicht rückgängig gemacht werden.

Songs und Folien können per Drag & Drop umsortiert und die Tonart jedes Songs direkt in der Liste geändert werden. Diese Änderungen werden sofort gespeichert und betreffen nur diese Setlist, nicht den ursprünglichen Song.

#### Sichtbarkeit

Beim Erstellen oder Bearbeiten einer Setlist kann ihre Sichtbarkeit festgelegt werden. *Öffentliche* Setlisten sind für alle Benutzer sichtbar und können von allen Editoren und Performern bearbeitet werden. *Private* Setlisten sind nur für Dich sichtbar und werden mit einem Schloss gekennzeichnet. Mit der Rolle *Beobachter* kannst du nur private Setlisten erstellen.

#### Folien

Neben Songs können Setlisten auch Folien mit einem Titel und einfachem Text enthalten, z.B. für Ansagen, Lesungen oder Pausen. Du kannst sie in der Setlistansicht oder im Bearbeitungsdialog hinzufügen und an die gewünschte Position verschieben. Zum Bearbeiten einer Folie klicke sie einfach an. Folien werden nur in der Präsentation angezeigt, sie sind nicht Teil von kopierten Listen und Exporten.

#### Präsentation und Synchronisation

Der Präsentationsmodus ist für den Viewport optimiert. Dabei wird die Schriftgröße soweit maximiert, dass immer ein ganzer Song oder eine ganze Folie angezeigt wird, um zu verhindern, dass beim Aufführen der Setlist gescrollt werden muss. Du kannst mit den Pfeiltasten oder den Schaltflächen am unteren Rand navigieren. Die Werkzeugleiste zeigt außerdem die aktuelle Uhrzeit und ermöglicht es, den Inhalt auszublenden, die Farben umzukehren und die Akkorde ein- und auszublenden. Der Bildschirm bleibt während der Präsentation an, sofern der Browser dies unterstützt.

So synchronisierst du die Präsentation auf mehreren Geräten oder in mehreren Browser-Tabs:

- Aktiviere zuerst *Synchronisieren* in der Werkzeugleiste der Setlistansicht.
- Starte dann die Präsentation auf allen Geräten.
- Aktiviere zuletzt die Synchronisierung in der Werkzeugleiste der Präsentation auf jedem Gerät, das folgen soll. Auf dem steuernden Gerät bleibt sie deaktiviert.

Die folgenden Geräte zeigen nun automatisch denselben Song oder dieselbe Folie wie das steuernde Gerät. Um sie weiter zu steuern, bewege auf dem steuernden Gerät den Mauszeiger über die Werkzeugleiste: Mit der *Fernsteuerung* kannst du auf allen synchronisierten Geräten den Inhalt ausblenden, die Farben umkehren und die Akkorde ein- und ausblenden, ohne deine eigene Ansicht zu ändern. So kannst du mit Akkorden spielen, während dein Publikum nur den Text sieht.

### Konto

Um die Daten in SongDrive zu schützen, müssen sich Benutzer für den Zugriff auf Songs, Setlisten und andere Funktionen authentifizieren. Neue Benutzer werden von einem Administrator eingeladen, der einen Einladungslink zur Registrierung eines Benutzerkontos verschickt. Sobald Du registriert bist, kannst du dich über die Login-Seite anmelden. Deaktiviere *Angemeldet bleiben* auf gemeinsam genutzten Geräten.

Wenn du dein Passwort vergessen hast, kannst du über den Link auf der Login-Seite einen Administrator um einen Link zum Zurücksetzen bitten. Dieser Link führt dich zu einer Seite, auf der du ein neues Passwort festlegen kannst.

Wenn du angemeldet bist, hast du Zugriff auf deine Profilseite. Diese findest du, indem du im Hauptmenü [auf deinen Namen](/profile) klickst. Sie bietet Folgendes:

- deinen Namen, deine Rolle und deine E-Mail-Adresse
- die Anzahl der Setlisten, die du erstellt, und der Songs, die du gespielt hast (die Summe aller Songs deiner Setlisten)
- *Ansicht*: Lege die Sprache und das Farbschema (automatisch, dunkel oder hell) von SongDrive fest. Diese Einstellungen werden nur im aktuellen Browser gespeichert.
- *Passwort ändern*: Lege ein neues Passwort mit mindestens 8 Zeichen fest. Zur Bestätigung benötigst du dein aktuelles Passwort.

Um deine weiteren Profilinformationen zu aktualisieren, besuche die [Amberbase Nutzerverwaltung](/amber/ui/userprofile).

### Info

Der Info-Bereich im Hauptmenü bietet nützliche allgemeine Informationen. Die Seite [Tastaturkürzel](/shortcuts) zeigt verfügbare Hotkeys in verschiedenen Ansichten von SongDrive, z.B. für die Navigation, Suche oder verschiedene Aktionen. Die Seite [Dokumentation](/documentation) gibt einen detaillierten Überblick über SongDrive, seine Nutzung und seine Funktionen. Außerdem befindet sich hier auch der Link zum offiziellen [GitHub Repository](https://github.com/devmount/SongDrive), wo SongDrive heruntergeladen und mitgestaltet werden kann.
