// Zentrale Angaben, die auf mehreren Seiten und in den strukturierten Daten vorkommen.
// Hier ändern, nicht in den einzelnen Seiten.

// Vorschau-Build (PUBLIC_VORSCHAU=1) zeigt Lücken in eckigen Klammern. Die Live-Seite blendet sie aus.
export const VORSCHAU = import.meta.env.PUBLIC_VORSCHAU === '1';
// Erst auf true setzen, wenn der Text der Unterseite „Meine Geschichte“ freigegeben ist.
export const GESCHICHTE_FERTIG = true; // freigegeben von Mario am 31.10.2026
export const GESCHICHTE_SICHTBAR = VORSCHAU || GESCHICHTE_FERTIG;

// „Was andere über mich sagen“ (Mario, 02.11.2026): Die Seite ist über ihren Link erreichbar, damit Mario die
// Zustimmung der fünf einholen kann. Sie steht nicht bei Google und nicht in der Sitemap. Ob und wann sie ins Menü
// kommt, entscheidet Mario; dann hier auf true setzen.
export const STIMMEN_OEFFENTLICH = true;

// IHK-Zertifikat (Mario, 01.11.2026): Bis zum 6.11.2026 steht an beiden Stellen „ab 6.11.“ dabei.
// Am 6.11. führt Mario den vorbereiteten Pull Request zusammen, der hier false durch true ersetzt.
export const ZERTIFIKAT_ERHALTEN = true;
export const ZERTIFIKAT_KOPF = 'IHK-zertifizierter systemischer Coach' + (ZERTIFIKAT_ERHALTEN ? '' : ' (ab\u00a06.11.)');

// Beschreibung für Google, neuer Leitsatz, freigegeben von Mario am 02.11.2026 (Textwerkstatt)
export const BESCHREIBUNG = 'Landest du immer wieder an derselben Stelle? Coaching für wiederkehrende Muster im Job, in der Familie, in der Liebe. Berlin, Wolfsburg, Hannover, online.';

export const SITE = {
  name: 'Mario Wochner',
  // Name in Fußzeile, beim Teilen, in den strukturierten Daten und in llms.txt (Mario, 06.12.2026)
  brand: 'Mario Wochner · Coaching für Muster in Beziehungen',
  email: 'coach@mario-wochner.de',
  phone: '+4915563417899',
  phoneDisplay: '0155 63417899',
  // Hauptstandorte, Bielefeld entfällt (Mario, 03.11.2026). Daraus entsteht die Ortszeile in der Fußzeile.
  orte: ['Berlin', 'Wolfsburg', 'Hannover'],
  // Link zur Terminbuchung, sobald das Werkzeug feststeht (offene Entscheidung im Projektstand)
  bookingUrl: '',
  social: {
    linkedin: 'https://www.linkedin.com/in/mario-wochner-412860373/',
    instagram: 'https://www.instagram.com/mario_on_offroad/',
  },
  // Preise je Stunde (60 Minuten), Preis-Paket freigegeben von Mario am 06.12.2026.
  // Vor Ort sinkt der Stundensatz mit jeder weiteren Stunde (150, 140, 130, 120 €), die Staffel erklärt Mario im Erstgespräch.
  preise: { vorOrt: 150, online: 120 },
  praxisraeume: ['Wolfsburg', 'Berlin'],
};

// Zeile im Fußbereich: sichtbarer, ehrlicher Ortsbezug für Suchmaschinen
export const ORTSZEILE = `Coaching in ${SITE.orte.slice(0, -1).join(', ')} und ${SITE.orte.at(-1)} sowie online.`;
