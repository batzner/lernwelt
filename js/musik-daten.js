"use strict";
window.MusikDaten = {
  "modules": [
    {
      "id": "ukulele",
      "title": "Die Ukulele entdecken",
      "icon": "🪕",
      "learn": [
        "Die Ukulele hat meist <strong>vier Saiten</strong>. Du zupfst sie an oder streichst mit dem Finger darüber.",
        "Der <strong>Kopf</strong> ist oben. Dort sitzen die Wirbel zum Stimmen. Der <strong>Hals</strong> verbindet Kopf und Korpus.",
        "Die schmalen Metallstreifen am Hals heißen <strong>Bünde</strong>. Wenn du einen Ton greifst, drückst du die Saite im Feld zwischen zwei Streifen.",
        "Der große, hohle Teil heißt <strong>Korpus</strong>. Er hilft, den Klang hörbar zu machen. In seiner Decke liegt das <strong>Schallloch</strong>.",
        "<strong>Entdecke das Bild:</strong> Tippe auf einen Namen. Der passende Teil wird markiert."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Wie viele Saiten hat eine Ukulele meist?",
          "options": [
            "Vier",
            "Sechs",
            "Acht"
          ],
          "right": 0,
          "hint": "Zähle die langen Linien im Bild.",
          "explain": "Eine Ukulele hat meist vier Saiten."
        },
        {
          "kind": "choice",
          "q": "Wo sitzen die Wirbel zum Stimmen?",
          "options": [
            "Am Korpus",
            "Am Kopf",
            "Am Schallloch"
          ],
          "right": 1,
          "hint": "Schau dir den oberen Teil an.",
          "explain": "Die Wirbel sitzen am Kopf."
        },
        {
          "kind": "choice",
          "q": "Welcher Teil verbindet Kopf und Korpus?",
          "options": [
            "Die Saite",
            "Das Schallloch",
            "Der Hals"
          ],
          "right": 2,
          "hint": "Suche den langen, schmalen Teil.",
          "explain": "Der Hals verbindet Kopf und Korpus."
        },
        {
          "kind": "choice",
          "q": "Wie heißen die schmalen Metallstreifen auf dem Hals?",
          "options": [
            "Bünde",
            "Wirbel",
            "Saiten"
          ],
          "right": 0,
          "hint": "Lies die Erklärung beim Hals noch einmal.",
          "explain": "Die Metallstreifen heißen Bünde."
        },
        {
          "kind": "choice",
          "q": "Welcher Teil ist groß und hohl?",
          "options": [
            "Der Kopf",
            "Der Korpus",
            "Der Bund"
          ],
          "right": 1,
          "hint": "Suche den Teil mit dem runden Loch.",
          "explain": "Der Korpus ist groß und hohl."
        },
        {
          "kind": "choice",
          "q": "Was zupfst du an, damit ein Ton entsteht?",
          "options": [
            "Das Schallloch",
            "Den Hals",
            "Eine Saite"
          ],
          "right": 2,
          "hint": "Welcher Teil kann hin und her schwingen?",
          "explain": "Du zupfst eine Saite an."
        },
        {
          "kind": "choice",
          "q": "Wie heißt das runde Loch im Korpus?",
          "options": [
            "Schallloch",
            "Bund",
            "Wirbel"
          ],
          "right": 0,
          "hint": "Schau auf die Mitte des Korpus.",
          "explain": "Das runde Loch heißt Schallloch."
        }
      ],
      "visual": "parts"
    },
    {
      "id": "schwingung",
      "title": "Wie eine Saite klingt",
      "icon": "〰️",
      "learn": [
        "Beim Zupfen <strong>schwingt</strong> die Saite. Sie bewegt sich schnell hin und her. So entsteht ein Ton.",
        "Bei <strong>derselben Saite</strong> gilt: Wenn ein kürzeres Stück schwingt, wird der Ton <strong>höher</strong>. Mit dem Finger kannst du das schwingende Stück verkürzen.",
        "Zupfst du dieselbe Saite <strong>kräftiger</strong>, wird der Ton vor allem <strong>lauter</strong>. Höher und lauter bedeuten nicht dasselbe.",
        "<strong>Höre die Beispielklänge.</strong> Das sind Klänge vom Computer. Sie zeigen den Unterschied, nicht den echten Klang einer Ukulele."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Was tut eine Saite nach dem Zupfen?",
          "options": [
            "Sie bleibt still.",
            "Sie schwingt.",
            "Sie wird länger."
          ],
          "right": 1,
          "hint": "Denke an die schnelle Bewegung.",
          "explain": "Die Saite schwingt hin und her."
        },
        {
          "kind": "choice",
          "q": "Bei derselben Saite schwingt nun ein kürzeres Stück. Der Ton wird …",
          "options": [
            "leiser.",
            "immer lauter.",
            "höher."
          ],
          "right": 2,
          "hint": "Es geht um die Tonhöhe.",
          "explain": "Ein kürzeres schwingendes Stück ergibt einen höheren Ton."
        },
        {
          "kind": "choice",
          "q": "Mila zupft dieselbe offene Saite kräftiger. Was ändert sich vor allem?",
          "options": [
            "Der Ton wird lauter.",
            "Der Ton wird tiefer.",
            "Die Saite bekommt einen anderen Namen."
          ],
          "right": 0,
          "hint": "Es geht um die Stärke beim Zupfen.",
          "explain": "Kräftigeres Zupfen macht den Ton vor allem lauter."
        },
        {
          "kind": "choice",
          "q": "Welcher Satz stimmt?",
          "options": [
            "Höher und lauter sind dasselbe.",
            "Ein Ton kann hoch und trotzdem leise sein.",
            "Ein tiefer Ton ist immer laut."
          ],
          "right": 1,
          "hint": "Tonhöhe und Lautstärke sind zwei verschiedene Dinge.",
          "explain": "Ein hoher Ton kann leise oder laut sein."
        }
      ],
      "visual": "sound"
    },
    {
      "id": "familie",
      "title": "Die Familie der Saiteninstrumente",
      "icon": "🎻",
      "learn": [
        "Bei einem <strong>Saiteninstrument</strong> entsteht der Ton durch schwingende Saiten.",
        "Ukulele und Gitarre werden oft <strong>gezupft</strong>. Bei der Geige kann ein Bogen über die Saiten <strong>streichen</strong>.",
        "Im <strong>Klavier</strong> schlagen kleine Hämmer gegen Saiten. Du bewegst die Hämmer, indem du Tasten drückst.",
        "Darum passt beides: Das Klavier ist ein <strong>Tasteninstrument</strong>. Für seinen Klang sorgen aber <strong>Saiten</strong>. Man kann Instrumente nach verschiedenen Merkmalen ordnen."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Wie spielst du die Ukulele meistens?",
          "options": [
            "Mit einem Bogen streichen",
            "Saiten zupfen oder anschlagen",
            "Hineinblasen"
          ],
          "right": 1,
          "hint": "Denke an deine Hand an den Saiten.",
          "explain": "Du zupfst die Saiten oder streichst mit dem Finger darüber."
        },
        {
          "kind": "choice",
          "q": "Was macht der Bogen bei der Geige?",
          "options": [
            "Er drückt Tasten.",
            "Er bläst Luft hinein.",
            "Er streicht über Saiten."
          ],
          "right": 2,
          "hint": "Schau auf die Spielweise.",
          "explain": "Der Bogen streicht über die Saiten."
        },
        {
          "kind": "choice",
          "q": "Was bringt die Saiten im Klavier zum Schwingen?",
          "options": [
            "Kleine Hämmer",
            "Luft aus dem Mund",
            "Ein Bogen"
          ],
          "right": 0,
          "hint": "Was passiert im Inneren, wenn du eine Taste drückst?",
          "explain": "Kleine Hämmer schlagen gegen die Saiten."
        },
        {
          "kind": "choice",
          "q": "Zu welcher Familie passt eine gezupfte Gitarre?",
          "options": [
            "Blasinstrumente",
            "Saiteninstrumente",
            "Instrumente ohne Saiten"
          ],
          "right": 1,
          "hint": "Welcher Teil schwingt bei der Gitarre?",
          "explain": "Bei der Gitarre schwingen Saiten."
        },
        {
          "kind": "choice",
          "q": "Welche Aussage passt zum Klavier?",
          "options": [
            "Es hat keine Saiten.",
            "Es wird nur mit einem Bogen gespielt.",
            "Es hat Tasten und Saiten."
          ],
          "right": 2,
          "hint": "Man kann ein Instrument nach mehreren Merkmalen ordnen.",
          "explain": "Das Klavier ist ein Tasteninstrument. Im Inneren schwingen Saiten."
        }
      ],
      "visual": "families"
    },
    {
      "id": "reise",
      "title": "Die Reise zur Ukulele",
      "icon": "⛵",
      "learn": [
        "Die Gitarre wurde in <strong>Spanien</strong> über lange Zeit weiterentwickelt. Eine klassische Gitarre hat meist <strong>sechs Saiten</strong>.",
        "<strong>1879</strong> kamen Menschen von der Insel <strong>Madeira</strong> nach <strong>Hawaiʻi</strong>. Sie brachten kleine Saiteninstrumente mit.",
        "Auf Hawaiʻi wurden diese Instrumente weitergebaut und verändert. Daraus entwickelte sich die <strong>Ukulele</strong>. Sie hat meist <strong>vier Saiten</strong>.",
        "Ein Instrument entsteht oft durch <strong>Austausch</strong>: Menschen reisen, bringen Ideen mit und verändern sie."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Was passt zur klassischen Gitarre?",
          "options": [
            "Meist vier Saiten",
            "Meist zwei Saiten",
            "Meist sechs Saiten"
          ],
          "right": 2,
          "hint": "Vergleiche Gitarre und Ukulele.",
          "explain": "Die klassische Gitarre hat meist sechs Saiten."
        },
        {
          "kind": "choice",
          "q": "Woher kamen die mitgebrachten kleinen Instrumente?",
          "options": [
            "Von Madeira",
            "Vom Mond",
            "Aus einem Klavier"
          ],
          "right": 0,
          "hint": "Suche den Start der Reise.",
          "explain": "Die Menschen kamen von Madeira."
        },
        {
          "kind": "choice",
          "q": "Wo entwickelte sich daraus die Ukulele?",
          "options": [
            "In Spanien",
            "Auf Hawaiʻi",
            "Im Inneren einer Geige"
          ],
          "right": 1,
          "hint": "Suche das Ziel der Reise.",
          "explain": "Auf Hawaiʻi wurden die Instrumente weiterentwickelt."
        },
        {
          "kind": "choice",
          "q": "Welche Reihenfolge stimmt?",
          "options": [
            "Ukulele auf Hawaiʻi → Reise → Instrumente auf Madeira",
            "Reise → Ukulele auf Hawaiʻi → Instrumente auf Madeira",
            "Instrumente auf Madeira → Reise → Ukulele auf Hawaiʻi"
          ],
          "right": 2,
          "hint": "Beginne vor der Schiffsreise.",
          "explain": "Zuerst gab es die kleinen Instrumente auf Madeira. Dann kam die Reise. Auf Hawaiʻi entwickelte sich die Ukulele."
        },
        {
          "kind": "choice",
          "q": "Warum gibt es Veränderungen bei Instrumenten?",
          "options": [
            "Menschen tauschen Ideen aus und bauen weiter.",
            "Alle Instrumente bleiben immer gleich.",
            "Ein Instrument darf nur in einem Land gespielt werden."
          ],
          "right": 0,
          "hint": "Denke an die Reise und das Weiterbauen.",
          "explain": "Menschen bringen Ideen mit und entwickeln Instrumente weiter."
        }
      ],
      "visual": "journey"
    },
    {
      "id": "welt",
      "title": "Saiteninstrumente in vielen Regionen",
      "icon": "🌍",
      "learn": [
        "<strong>Afghanistan:</strong> Die <strong>Rubab</strong> wird gezupft. <strong>Türkei:</strong> Die <strong>Bağlama</strong> hat einen langen Hals und wird gezupft.",
        "<strong>Kroatien:</strong> Die <strong>Tambura</strong> oder <strong>Tamburica</strong> wird gezupft, auch in Gruppen. <strong>Thailand:</strong> Bei der <strong>Saw U</strong> streicht ein Bogen über zwei Saiten.",
        "<strong>Bosnien und Herzegowina:</strong> <strong>Sevdalinka</strong> ist eine Liedform. Eine <strong>Saz</strong> kann den Gesang begleiten.",
        "Das sind <strong>Beispiele</strong>. Instrumente und Musik reisen über Ländergrenzen. Sie gehören nicht nur zu einem einzigen Land."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Welches Beispiel gehört hier zu Afghanistan?",
          "options": [
            "Tambura",
            "Rubab",
            "Saw U"
          ],
          "right": 1,
          "hint": "Suche das Land in den Lernkarten.",
          "explain": "Die Rubab ist hier das Beispiel aus Afghanistan."
        },
        {
          "kind": "choice",
          "q": "Welches Instrument wird hier mit einem Bogen gespielt?",
          "options": [
            "Rubab",
            "Bağlama",
            "Saw U"
          ],
          "right": 2,
          "hint": "Suche die Spielweise in den Karten.",
          "explain": "Die Saw U wird mit einem Bogen gespielt."
        },
        {
          "kind": "choice",
          "q": "Was ist Sevdalinka?",
          "options": [
            "Eine Liedform",
            "Ein Metallstreifen am Hals",
            "Ein Instrument mit vier Saiten"
          ],
          "right": 0,
          "hint": "Trenne Lied und Instrument.",
          "explain": "Sevdalinka ist eine Liedform aus Bosnien und Herzegowina."
        },
        {
          "kind": "choice",
          "q": "Welches Instrument hat hier einen langen Hals und passt zur Türkei?",
          "options": [
            "Klavier",
            "Bağlama",
            "Saw U"
          ],
          "right": 1,
          "hint": "Vergleiche Land und Beschreibung.",
          "explain": "Die Bağlama ist eine Langhalslaute und wird gezupft."
        },
        {
          "kind": "choice",
          "q": "Wo ist die Tambura in unseren Beispielen zu finden?",
          "options": [
            "In Thailand",
            "Auf Hawaiʻi",
            "In Kroatien"
          ],
          "right": 2,
          "hint": "Suche den Instrumentennamen in den Karten.",
          "explain": "Hier steht die Tambura als Beispiel für Kroatien."
        },
        {
          "kind": "choice",
          "q": "Eine Saz spielt zu einem Sevdalinka-Lied. Was passt?",
          "options": [
            "Ein Instrument begleitet den Gesang.",
            "Ein Lied stimmt die Saiten.",
            "Sevdalinka ist der Name einer Taste."
          ],
          "right": 0,
          "hint": "Welche Aufgabe hat das Instrument neben dem Gesang?",
          "explain": "Die Saz kann den Gesang begleiten."
        }
      ],
      "visual": "world"
    },
    {
      "id": "menschen",
      "title": "Solo, Begleitung und Musikstile",
      "icon": "🎶",
      "learn": [
        "Bei einem <strong>Solo</strong> steht das Spiel einer Person im Mittelpunkt. Eine <strong>Begleitung</strong> unterstützt zum Beispiel den Gesang.",
        "<strong>Rock</strong>, <strong>Klassik</strong> und <strong>Pop</strong> sind Musikstile. Solo und Begleitung beschreiben eine Aufgabe in der Musik.",
        "<strong>Jake Shimabukuro</strong> spielt Ukulele, auch Stücke aus dem Rock. <strong>Israel Kamakawiwoʻole</strong> sang und begleitete sich auf der Ukulele. Er kam aus Hawaiʻi.",
        "<strong>Andrés Segovia</strong> kam aus Spanien und spielte klassische Gitarre in Konzerten. <strong>María Luisa Anido</strong> kam aus Argentinien, spielte klassische Gitarre und schrieb Musik.",
        "Ein Instrument kann in <strong>verschiedenen Musikstilen</strong> vorkommen. Die Steckbriefe helfen dir. Du musst die langen Namen hier nicht schreiben."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Ein Kind spielt allein vor. Sein Spiel steht im Mittelpunkt. Was passt?",
          "options": [
            "Solo",
            "Taktstrich",
            "Bund"
          ],
          "right": 0,
          "hint": "Welche Rolle hat das Spiel dieses Kindes?",
          "explain": "Das Kind spielt ein Solo."
        },
        {
          "kind": "choice",
          "q": "Eine Ukulele spielt zum Gesang. Welche Aufgabe hat sie?",
          "options": [
            "Sie zählt die Bünde.",
            "Sie begleitet.",
            "Sie ist die Liedform."
          ],
          "right": 1,
          "hint": "Die Ukulele unterstützt hier den Gesang.",
          "explain": "Die Ukulele übernimmt eine Begleitung."
        },
        {
          "kind": "multi",
          "q": "Welche zwei Wörter nennen Musikstile? Wähle beide.",
          "options": [
            "Rock",
            "Begleitung",
            "Klassik"
          ],
          "right": [
            0,
            2
          ],
          "hint": "Gesucht sind Arten von Musik, keine Aufgaben beim Spielen.",
          "explain": "Rock und Klassik sind Musikstile. Begleitung ist eine Aufgabe."
        },
        {
          "kind": "multi",
          "q": "Wer spielt in den Steckbriefen Ukulele? Wähle beide.",
          "options": [
            "Jake Shimabukuro",
            "Andrés Segovia",
            "Israel Kamakawiwoʻole",
            "María Luisa Anido"
          ],
          "right": [
            0,
            2
          ],
          "hint": "Du darfst die Steckbriefe oben nutzen.",
          "explain": "Jake Shimabukuro und Israel Kamakawiwoʻole spielen Ukulele."
        },
        {
          "kind": "choice",
          "q": "Wer spielte klassische Gitarre und schrieb Musik?",
          "options": [
            "Israel Kamakawiwoʻole",
            "Jake Shimabukuro",
            "María Luisa Anido"
          ],
          "right": 2,
          "hint": "Suche im Steckbrief nach beiden Angaben.",
          "explain": "María Luisa Anido spielte klassische Gitarre und schrieb Musik."
        },
        {
          "kind": "choice",
          "q": "Kann dieselbe Ukulele in Pop und in Rock vorkommen?",
          "options": [
            "Ja, ein Instrument kann zu verschiedenen Stilen passen.",
            "Nein, jede Ukulele hat nur einen Stil.",
            "Nur wenn sie sechs Saiten hat."
          ],
          "right": 0,
          "hint": "Instrument und Musikstil sind nicht dasselbe.",
          "explain": "Eine Ukulele kann in verschiedenen Musikstilen vorkommen."
        }
      ],
      "visual": "people"
    },
    {
      "id": "puls",
      "title": "Puls und Viervierteltakt",
      "icon": "👏",
      "learn": [
        "Der <strong>Puls</strong> geht gleichmäßig weiter: wie ruhige Schritte. Sprich dazu: <strong>eins, zwei, drei, vier</strong>.",
        "Im <strong>Viervierteltakt</strong> passen vier Viertelschläge in einen Takt. Bei der nächsten <strong>Eins</strong> beginnt ein neuer Takt.",
        "Ein <strong>Taktstrich</strong> trennt die Takte: <strong>1 2 3 4 | 1 2 3 4</strong>. Die Eins hilft dir, den Anfang zu hören.",
        "<strong>Rhythmus</strong> ist das Muster aus langen und kurzen Tönen und Pausen. Der Puls läuft darunter gleichmäßig weiter."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Welche Zahlen passen in einen Viervierteltakt?",
          "options": [
            "1 2 3",
            "1 2 3 4",
            "1 2 3 4 5"
          ],
          "right": 1,
          "hint": "Die erste Zahl im Namen nennt die Anzahl der Viertelschläge.",
          "explain": "Im Viervierteltakt zählst du 1, 2, 3, 4."
        },
        {
          "kind": "choice",
          "q": "Was kommt nach der Vier im nächsten Takt?",
          "options": [
            "Fünf",
            "Null",
            "Eins"
          ],
          "right": 2,
          "hint": "Ein neuer Takt beginnt.",
          "explain": "Im nächsten Takt beginnt das Zählen wieder bei Eins."
        },
        {
          "kind": "choice",
          "q": "Was macht ein Taktstrich?",
          "options": [
            "Er trennt die Takte.",
            "Er macht die Saite kürzer.",
            "Er nennt einen Musikstil."
          ],
          "right": 0,
          "hint": "Schau auf den Strich zwischen den Zahlengruppen.",
          "explain": "Ein Taktstrich trennt die Takte."
        },
        {
          "kind": "choice",
          "q": "Vier Viervierteltakte: Wie viele Viertelschläge sind das?",
          "options": [
            "8",
            "16",
            "4"
          ],
          "right": 1,
          "hint": "Zähle für jeden Takt vier Schläge.",
          "explain": "4 × 4 = 16 Viertelschläge."
        },
        {
          "kind": "choice",
          "q": "Was beschreibt den Puls?",
          "options": [
            "Ein beliebiges Muster aus langen und kurzen Tönen",
            "Ein Instrumentenname",
            "Gleichmäßige Schläge"
          ],
          "right": 2,
          "hint": "Denke an gleichmäßige Schritte.",
          "explain": "Der Puls geht gleichmäßig weiter."
        }
      ],
      "visual": "pulse"
    },
    {
      "id": "noten",
      "title": "Töne und Pausen dauern verschieden lang",
      "icon": "🎵",
      "learn": [
        "<strong>Zusatzwissen:</strong> Hier zählt ein Viertelschlag als ein Schlag. Eine <strong>Viertelnote</strong> dauert einen Schlag, eine <strong>halbe Note</strong> zwei und eine <strong>ganze Note</strong> vier.",
        "Zwei <strong>Achtelnoten</strong> passen in einen Viertelschlag. Sprich: <strong>eins-und, zwei-und</strong>.",
        "Eine <strong>Pause</strong> ist stille Zeit. Auch dann zählst du weiter. Eine Viertelpause dauert einen, eine halbe Pause zwei und eine ganze Pause im Viervierteltakt vier Schläge. Eine Achtelpause dauert einen halben Viertelschlag.",
        "Im <strong>Dreivierteltakt</strong> zählst du <strong>1 2 3</strong>. Im <strong>Zweivierteltakt</strong> zählst du <strong>1 2</strong>. Beim Wiederholungszeichen spielst du den markierten Abschnitt noch einmal."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Wie lange dauert hier eine halbe Note?",
          "options": [
            "Einen Viertelschlag",
            "Zwei Viertelschläge",
            "Vier Viertelschläge"
          ],
          "right": 1,
          "hint": "Vergleiche die Zeitleisten.",
          "explain": "Eine halbe Note dauert zwei Viertelschläge."
        },
        {
          "kind": "choice",
          "q": "Was passt genau in einen Viervierteltakt?",
          "options": [
            "Zwei Viertelnoten",
            "Eine halbe Note und eine Viertelnote",
            "Eine halbe Note und zwei Viertelnoten"
          ],
          "right": 2,
          "hint": "Zähle die Dauer der einzelnen Noten zusammen.",
          "explain": "2 + 1 + 1 = 4 Viertelschläge."
        },
        {
          "kind": "choice",
          "q": "Was machst du während einer Pause?",
          "options": [
            "Still bleiben und weiterzählen",
            "Schneller werden",
            "Den Takt vergessen"
          ],
          "right": 0,
          "hint": "Auch stille Zeit gehört zur Musik.",
          "explain": "Du spielst nicht und zählst den Puls weiter."
        },
        {
          "kind": "choice",
          "q": "Wie viele Achtelnoten passen in einen Viertelschlag?",
          "options": [
            "Eine",
            "Zwei",
            "Vier"
          ],
          "right": 1,
          "hint": "Denke an eins-und.",
          "explain": "Zwei Achtelnoten passen in einen Viertelschlag."
        },
        {
          "kind": "choice",
          "q": "Welche Zahlengruppe passt zum Dreivierteltakt?",
          "options": [
            "1 2 3 4",
            "1 2",
            "1 2 3"
          ],
          "right": 2,
          "hint": "Vergleiche die Taktarten.",
          "explain": "Im Dreivierteltakt zählst du 1, 2, 3."
        },
        {
          "kind": "choice",
          "q": "Eine Viertelnote, eine Viertelpause und eine halbe Note: Passt das in einen Viervierteltakt?",
          "options": [
            "Ja: 1 + 1 + 2 = 4.",
            "Nein: Eine Pause zählt nicht.",
            "Nein: Es sind immer nur drei Schläge."
          ],
          "right": 0,
          "hint": "Die stille Zeit zählt genauso mit.",
          "explain": "Die drei Zeichen dauern zusammen vier Viertelschläge."
        }
      ],
      "visual": "notes"
    },
    {
      "id": "akkorde",
      "title": "Griffbilder lesen und Akkorde entdecken",
      "icon": "🤚",
      "learn": [
        "Ein <strong>Akkord</strong> besteht aus mehreren Tönen, die zusammen klingen. Wir nutzen eine Ukulele mit der Stimmung <strong>G – C – E – A</strong>. Das gilt nicht für eine anders gestimmte Bariton-Ukulele.",
        "Im Griffbild stehen die Saiten von <strong>links nach rechts: G, C, E, A</strong>. Die Felder zeigen die Bünde. Ein <strong>Punkt</strong> zeigt, wo du eine Saite drückst. Ein <strong>offener Kreis</strong> heißt: Diese Saite bleibt offen.",
        "<strong>C-Dur:</strong> A im 3. Bund. <strong>A-Moll:</strong> G im 2. Bund. <strong>F-Dur:</strong> G im 2. Bund und E im 1. Bund. <strong>G-Dur:</strong> C im 2. Bund, E im 3. Bund und A im 2. Bund. Alle anderen Saiten bleiben offen.",
        "Halte das Instrument bequem. Drücke die Saite <strong>kurz vor dem Metallstreifen</strong>, auf der Seite zum Kopf hin. Du brauchst nicht fest zu pressen. Wenn etwas weh tut, mache eine Pause und hole Hilfe.",
        "<strong>Freiwilliges Extra: D-Dur.</strong> G, C und E im 2. Bund. A bleibt offen. Hier musst du nicht schnell zwischen Akkorden wechseln."
      ],
      "tasks": [
        {
          "kind": "chord",
          "q": "Baue das Griffbild für C-Dur. Wähle bei jeder Saite „offen“ oder den Bund.",
          "chord": "C",
          "hint": "Lies die Saitennamen oben. Vergleiche Saite für Saite mit dem Griffbild im Lernteil.",
          "explain": "Das ist das Griffbild für C-Dur."
        },
        {
          "kind": "chord",
          "q": "Baue das Griffbild für A-Moll. Wähle bei jeder Saite „offen“ oder den Bund.",
          "chord": "Am",
          "hint": "Lies die Saitennamen oben. Vergleiche Saite für Saite mit dem Griffbild im Lernteil.",
          "explain": "Das ist das Griffbild für A-Moll."
        },
        {
          "kind": "chord",
          "q": "Baue das Griffbild für F-Dur. Wähle bei jeder Saite „offen“ oder den Bund.",
          "chord": "F",
          "hint": "Lies die Saitennamen oben. Vergleiche Saite für Saite mit dem Griffbild im Lernteil.",
          "explain": "Das ist das Griffbild für F-Dur."
        },
        {
          "kind": "chord",
          "q": "Baue das Griffbild für G-Dur. Wähle bei jeder Saite „offen“ oder den Bund.",
          "chord": "G",
          "hint": "Lies die Saitennamen oben. Vergleiche Saite für Saite mit dem Griffbild im Lernteil.",
          "explain": "Das ist das Griffbild für G-Dur."
        },
        {
          "kind": "choice",
          "q": "Was bedeutet ein offener Kreis im Griffbild?",
          "options": [
            "Diese Saite bleibt offen.",
            "Du drückst besonders fest.",
            "Du spielst die Saite nie."
          ],
          "right": 0,
          "hint": "Beachte den Unterschied zwischen Punkt und Kreis.",
          "explain": "Ein offener Kreis bedeutet: Die Saite wird nicht heruntergedrückt."
        },
        {
          "kind": "choice",
          "q": "Was ist ein Akkord?",
          "options": [
            "Eine einzelne Pause",
            "Mehrere Töne, die zusammen klingen",
            "Der Name eines Bundes"
          ],
          "right": 1,
          "hint": "Denke an den gemeinsamen Klang der Saiten.",
          "explain": "Bei einem Akkord klingen mehrere Töne zusammen."
        }
      ],
      "visual": "chords"
    },
    {
      "id": "spielen",
      "title": "Im Takt begleiten",
      "icon": "🪕",
      "learn": [
        "<strong>Ohne Ukulele:</strong> Nutze den Zählhelfer. Klopfe den Puls auf dein Bein. Klatsche nur auf der <strong>Eins</strong>.",
        "<strong>Mit Ukulele:</strong> Wähle einen Akkord. Nimm dir Zeit für den Griff. Zähle einen Takt vor. Streiche dann auf der <strong>Eins</strong> einmal über die Saiten. Lass den Akkord klingen und zähle weiter.",
        "Unser Übungsplan ist <strong>C | Am | Pause | Am</strong>. Jeder Abschnitt dauert vier Viertelschläge. Im Pausentakt klingt <strong>nichts</strong>: Stoppe den Klang vorher sanft mit der Hand auf den Saiten. Die Hand bleibt ruhig, du zählst weiter.",
        "Übe die Griffe auch <strong>einzeln</strong>. Vor einem anderen Griff darfst du den Zählhelfer stoppen und dich vorbereiten. <strong>Schnelle Akkordwechsel sind hier nicht das Ziel.</strong>",
        "<strong>Selbst prüfen:</strong> Habe ich vorgezählt? Kam mein Einsatz auf der Eins? Habe ich gleichmäßig weitergezählt? Beim Spielen zu Hause gibt es keine automatische Note."
      ],
      "tasks": [
        {
          "kind": "choice",
          "q": "Auf welchem Schlag beginnt der Abschlag in unserem Plan?",
          "options": [
            "Auf der Zwei",
            "Auf der Eins",
            "Auf der Vier"
          ],
          "right": 1,
          "hint": "Suche den Anfang des Taktes.",
          "explain": "In diesem Übungsplan spielst du auf der Eins."
        },
        {
          "kind": "choice",
          "q": "Was machst du im Pausentakt?",
          "options": [
            "Einen neuen Ton spielen",
            "Nicht mehr zählen",
            "Den Klang stoppen und leise weiterzählen"
          ],
          "right": 2,
          "hint": "Eine Pause ist stille Zeit im Takt.",
          "explain": "Du stoppst den Klang und zählst weiter."
        },
        {
          "kind": "choice",
          "q": "Du brauchst Zeit für einen anderen Griff. Was ist hier sinnvoll?",
          "options": [
            "Stoppen, den Griff vorbereiten und neu vorzählen",
            "Immer schneller spielen",
            "Mit Schmerzen weiterspielen"
          ],
          "right": 0,
          "hint": "Hier geht es um sichere einzelne Griffe.",
          "explain": "Du darfst stoppen und den nächsten Griff in Ruhe vorbereiten."
        },
        {
          "kind": "choice",
          "q": "Welche Reihenfolge hat unser Übungsplan?",
          "options": [
            "C | Pause | Am | C",
            "C | Am | Pause | Am",
            "Am | C | C | Pause"
          ],
          "right": 1,
          "hint": "Lies den Plan oben und vergleiche Takt für Takt.",
          "explain": "Unser Plan lautet C, Am, Pause, Am."
        },
        {
          "kind": "multi",
          "q": "Welche zwei Dinge helfen beim gemeinsamen Spielen? Wähle beide.",
          "options": [
            "Jede Person spielt in einem anderen Tempo.",
            "Alle hören auf den gleichen Puls.",
            "Alle achten auf den Start."
          ],
          "right": [
            1,
            2
          ],
          "hint": "Denke an gleichmäßiges Spielen und den gemeinsamen Einsatz.",
          "explain": "Ein gemeinsamer Puls und ein klarer Start helfen."
        }
      ],
      "visual": "play"
    }
  ],
  "chords": {
    "C": {
      "name": "C-Dur",
      "frets": [
        0,
        0,
        0,
        3
      ],
      "fingers": [
        0,
        0,
        0,
        3
      ]
    },
    "Am": {
      "name": "A-Moll",
      "frets": [
        2,
        0,
        0,
        0
      ],
      "fingers": [
        2,
        0,
        0,
        0
      ]
    },
    "F": {
      "name": "F-Dur",
      "frets": [
        2,
        0,
        1,
        0
      ],
      "fingers": [
        2,
        0,
        1,
        0
      ]
    },
    "G": {
      "name": "G-Dur",
      "frets": [
        0,
        2,
        3,
        2
      ],
      "fingers": [
        0,
        1,
        3,
        2
      ]
    },
    "D": {
      "name": "D-Dur · freiwillig",
      "frets": [
        2,
        2,
        2,
        0
      ],
      "fingers": [
        1,
        2,
        3,
        0
      ]
    }
  }
};
