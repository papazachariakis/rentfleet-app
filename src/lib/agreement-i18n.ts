export type AgreementSecondLang = "en" | "de" | "fr" | "it" | "ru";

export function resolveAgreementSecondLang(
  bookingLocale?: string | null
): AgreementSecondLang {
  const code = (bookingLocale || "el").toLowerCase().slice(0, 2);
  if (code === "de" || code === "fr" || code === "it" || code === "ru") {
    return code;
  }
  // If booking is Greek ("el") or anything else, second language is English
  return "en";
}

export type AgreementLangPack = {
  bannerTitle: string;
  termsBanner: string;
  termsHeading: string;
  shortDeclaration: string;
  signatureLabel: string;
  articles: { title: string; body: string }[];
};

export const AGREEMENT_LANGS: Record<AgreementSecondLang, AgreementLangPack> = {
  en: {
    bannerTitle: "RENTAL AGREEMENT",
    termsBanner: "TERMS & CONDITIONS OF RENTAL",
    termsHeading: "TERMS & CONDITIONS OF CAR RENTAL (SELF-DRIVE)",
    shortDeclaration:
      "I HAVE READ AND AGREE WITH THE TERMS AND CONDITIONS OF THIS RENTAL AGREEMENT. IN CASE CHARGES ARE PAID BY CARD, MY SIGNATURE BELOW APPLIES TO ALL OBLIGATIONS ARISING FROM THIS AGREEMENT. NO INSURANCE COVERS DAMAGES ON TYRES, THE INTERIOR OR THE UNDERSIDE OF THE CAR. ALL TRAFFIC VIOLATIONS ARE PAID BY THE RENTER. FUEL POLICY: SAME TO SAME / FULL TO FULL.",
    signatureLabel: "Renter's Signature (Terms Accepted)",
    articles: [
      {
        title: "1. Delivery & Return:",
        body: "The renter received the vehicle in excellent working condition, suitable for its intended use, as recorded in the inspection diagram on Page 1. The renter agrees to return the vehicle in the same condition at the agreed location and time, along with all documents, keys and accessories.",
      },
      {
        title: "2. Drivers & Driving License:",
        body: "The vehicle may only be driven by the renter and any additional drivers named in this agreement who hold a valid driving license for the corresponding vehicle category.",
      },
      {
        title: "3. Fuel Policy:",
        body: "The fuel policy is “Same to Same / Full to Full”. The vehicle must be returned with the same fuel level as at pickup. Any missing fuel will be charged to the renter.",
      },
      {
        title: "4. Use Restrictions:",
        body: "It is strictly prohibited to: (a) sub-rent or transfer the vehicle to third parties, (b) carry passengers or goods for hire, (c) drive under the influence of alcohol, drugs or medication, (d) participate in races or drive off-road (unpaved roads/beaches), (e) tow other vehicles, or (f) take the vehicle abroad or onto a ferry without prior written consent.",
      },
      {
        title: "5. Insurance & Exclusions:",
        body: "The vehicle is covered by mandatory third-party liability insurance and any optional coverages (CDW / FDW / PAI / TP) accepted on Page 1. No insurance covers: damages to tyres, wheels, interior cabin, underside of the vehicle, lost keys, wrong fuel, or damages caused by traffic law violations or driver negligence.",
      },
      {
        title: "6. Accident or Breakdown:",
        body: "In the event of an accident, theft or breakdown, the renter must immediately notify the rental company and the Police, remain at the scene, and complete an accident report. No repairs may be carried out without prior authorization.",
      },
      {
        title: "7. Traffic Violations & Fines:",
        body: "All traffic violations, parking tickets, tolls and administrative fines incurred during the rental period are the sole responsibility of the renter, even if notified after return.",
      },
      {
        title: "8. Payments, Deposit & Mileage:",
        body: "The renter agrees to pay the rental charges, selected extras (child seats/boosters, airport delivery/collection fee), any excess mileage charges beyond the agreed limit, and any uncovered damages. The security deposit is refunded upon inspection if no charges apply.",
      },
      {
        title: "9. Extensions:",
        body: "Any extension requires prior approval from the rental company at least 24 hours before the scheduled return. Delays exceeding 1 hour may be charged as an extra rental day.",
      },
      {
        title: "10. Jurisdiction & Privacy:",
        body: "Any dispute shall be subject to the exclusive jurisdiction of the Courts of the rental company's registered seat in Greece. Personal data is processed in accordance with GDPR and Greek tax regulations (AADE / myDATA).",
      },
    ],
  },
  de: {
    bannerTitle: "MIETVERTRAG",
    termsBanner: "MIETBEDINGUNGEN",
    termsHeading: "ALLGEMEINE MIETBEDINGUNGEN (SELBSTFAHRER)",
    shortDeclaration:
      "ICH HABE DIE BEDINGUNGEN DIESES MIETVERTRAGS GELESEN UND STIMME IHNEN VOLLSTÄNDIG ZU. FALLS DIE ZAHLUNG PER KREDIT- ODER DEBITKARTE ERFOLGT, GILT MEINE UNTERSCHRIFT FÜR ALLE VERPFLICHTUNGEN AUS DIESEM VERTRAG. KEINE VERSICHERUNG DECKT SCHÄDEN AN REIFEN, INNENRAUM ODER UNTERBODEN DES FAHRZEUGS. ALLE VERKEHRSVERSTÖSSE GEHEN ZU LASTEN DES MIETERS. TANKREGELUNG: GLEICH ZU GLEICH / VOLL ZU VOLL.",
    signatureLabel: "Unterschrift des Mieters (Bedingungen akzeptiert)",
    articles: [
      {
        title: "1. Übergabe & Rückgabe:",
        body: "Der Mieter hat das Fahrzeug in einwandfreiem Zustand gemäß dem Übergabeprotokoll auf Seite 1 erhalten und verpflichtet sich, es zum vereinbarten Zeitpunkt und Ort mit allen Dokumenten und Schlüsseln zurückzugeben.",
      },
      {
        title: "2. Fahrer & Führerschein:",
        body: "Das Fahrzeug darf nur vom Mieter und den im Vertrag eingetragenen Zusatzfahrern mit gültigem Führerschein der entsprechenden Klasse gefahren werden.",
      },
      {
        title: "3. Tankregelung:",
        body: "Es gilt „Gleich zu Gleich / Voll zu Voll“. Das Fahrzeug muss mit dem gleichen Tankstand zurückgegeben werden. Fehlender Kraftstoff wird berechnet.",
      },
      {
        title: "4. Nutzungsbeschränkungen:",
        body: "Streng verboten sind: Untervermietung, gewerbliche Beförderung, Fahren unter Alkohol-/Drogeneinfluss, Rennen oder Fahren abseits befestigter Straßen (Schotter/Strände), Abschleppen sowie Fährfahrten oder Auslandsfahrten ohne schriftliche Genehmigung.",
      },
      {
        title: "5. Versicherung & Ausschlüsse:",
        body: "Das Fahrzeug ist haftpflichtversichert sowie gemäß den auf Seite 1 gewählten Zusatzdeckungen (CDW/FDW/PAI/TP). Keine Versicherung deckt Schäden an Reifen, Felgen, Innenraum, Unterboden, Schlüsselverlust, Falschbetankung oder grobe Fahrlässigkeit.",
      },
      {
        title: "6. Unfall oder Panne:",
        body: "Bei Unfall, Diebstahl oder Panne sind unverzüglich der Vermieter und die Polizei zu informieren. Reparaturen ohne Genehmigung sind untersagt.",
      },
      {
        title: "7. Verkehrsverstöße & Bußgelder:",
        body: "Alle Bußgelder, Parkstrafen und Mautgebühren während der Mietzeit trägt ausschließlich der Mieter.",
      },
      {
        title: "8. Zahlungen, Kaution & Kilometer:",
        body: "Der Mieter begleicht Mietpreis, Extras (Kindersitze/Booster, Flughafengebühr), eventuelle Mehrkilometer und nicht gedeckte Schäden. Die Kaution wird nach Kontrolle erstattet.",
      },
      {
        title: "9. Verlängerung:",
        body: "Eine Verlängerung muss mindestens 24 Stunden vor Rückgabe genehmigt werden. Verspätungen über 1 Stunde können als zusätzlicher Miettag berechnet werden.",
      },
      {
        title: "10. Gerichtsstand & Datenschutz:",
        body: "Ausschließlicher Gerichtsstand ist der Sitz des Vermieters in Griechenland. Personenbezogene Daten werden gemäß DSGVO und griechischem Steuerrecht (AADE/myDATA) verarbeitet.",
      },
    ],
  },
  fr: {
    bannerTitle: "CONTRAT DE LOCATION",
    termsBanner: "CONDITIONS GÉNÉRALES DE LOCATION",
    termsHeading: "CONDITIONS GÉNÉRALES DE LOCATION (SANS CHAUFFEUR)",
    shortDeclaration:
      "J'AI LU ET J'ACCEPTE LES CONDITIONS DU PRÉSENT CONTRAT DE LOCATION. SI LE PAIEMENT EST EFFECTUÉ PAR CARTE BANCAIRE, MA SIGNATURE S'APPLIQUE À TOUTES LES OBLIGATIONS DU PRÉSENT CONTRAT. AUCUNE ASSURANCE NE COUVRE LES DOMMAGES AUX PNEUS, À L'INTÉRIEUR ET AU DESSOUS DU VÉHICULE. TOUTES LES INFRACTIONS ROUTIÈRES SONT À LA CHARGE DU LOCATAIRE. CARBURANT : IDENTIQUE / PLEIN À PLEIN.",
    signatureLabel: "Signature du locataire (Conditions acceptées)",
    articles: [
      {
        title: "1. Livraison & Restitution :",
        body: "Le locataire a reçu le véhicule en parfait état selon le schéma de la page 1 et s'engage à le restituer au lieu et à l'heure convenus avec tous les documents et clés.",
      },
      {
        title: "2. Conducteurs & Permis :",
        body: "Le véhicule ne peut être conduit que par le locataire et les conducteurs additionnels mentionnés au contrat, titulaires d'un permis valide.",
      },
      {
        title: "3. Politique de carburant :",
        body: "Politique « Identique / Plein à plein ». Tout carburant manquant au retour sera facturé au locataire.",
      },
      {
        title: "4. Restrictions d'utilisation :",
        body: "Sont strictement interdits : la sous-location, le transport rémunéré, la conduite sous l'emprise d'alcool/stupéfiants, la conduite hors routes goudronnées, le remorquage et l'embarquement sur ferry sans accord écrit.",
      },
      {
        title: "5. Assurances & Exclusions :",
        body: "Le véhicule bénéficie de la responsabilité civile et des options acceptées en page 1 (CDW/FDW/PAI/TP). Sont exclus : pneus, jantes, intérieur, bas de caisse, perte de clés, erreur de carburant et négligence.",
      },
      {
        title: "6. Accident ou Panne :",
        body: "En cas d'accident, vol ou panne, le locataire doit prévenir immédiatement le loueur et la police. Aucune réparation sans autorisation.",
      },
      {
        title: "7. Infractions & Amendes :",
        body: "Toutes les amendes et contraventions survenues pendant la location sont à la charge exclusive du locataire.",
      },
      {
        title: "8. Paiements, Caution & Kilométrage :",
        body: "Le locataire règle la location, les options (sièges enfants/rehausseurs, frais aéroport), les kilomètres supplémentaires et dommages non couverts. La caution est restituée après contrôle.",
      },
      {
        title: "9. Prolongation :",
        body: "Toute prolongation nécessite l'accord du loueur au moins 24h à l'avance. Tout retard supérieur à 1 heure peut être facturé comme une journée supplémentaire.",
      },
      {
        title: "10. Juridiction & RGPD :",
        body: "Tout litige relève des tribunaux du siège du loueur en Grèce. Les données sont traitées conformément au RGPD et à la législation fiscale grecque (AADE/myDATA).",
      },
    ],
  },
  it: {
    bannerTitle: "CONTRATTO DI NOLEGGIO",
    termsBanner: "TERMINI E CONDIZIONI DI NOLEGGIO",
    termsHeading: "CONDIZIONI GENERALI DI NOLEGGIO (SENZA CONDUCENTE)",
    shortDeclaration:
      "HO LETTO E ACCETTO I TERMINI E LE CONDIZIONI DEL PRESENTE CONTRATTO DI NOLEGGIO. IN CASO DI PAGAMENTO CON CARTA, LA MIA FIRMA VALE PER TUTTI GLI OBBLIGHI DERIVANTI DAL PRESENTE CONTRATTO. NESSUNA ASSICURAZIONE COPRE DANNI A PNEUMATICI, INTERNI E SOTTOSCOCCA DEL VEICOLO. TUTTE LE MULTE SONO A CARICO DEL NOLEGGIATORE. CARBURANTE: STESSO LIVELLO / PIENO-PIENO.",
    signatureLabel: "Firma del noleggiatore (Condizioni accettate)",
    articles: [
      {
        title: "1. Consegna & Riconsegna:",
        body: "Il cliente ha ricevuto il veicolo in ottime condizioni come indicato nello schema di pagina 1 e si impegna a riconsegnarlo nel luogo e orario concordati con documenti e chiavi.",
      },
      {
        title: "2. Conducenti & Patente:",
        body: "Il veicolo può essere guidato solo dal cliente e dai conducenti aggiuntivi indicati nel contratto con patente valida.",
      },
      {
        title: "3. Politica Carburante:",
        body: "Vige la politica «Stesso livello / Pieno-Pieno». Eventuale carburante mancante sarà addebitato al cliente.",
      },
      {
        title: "4. Divieti d'uso:",
        body: "Sono severamente vietati: subnoleggio, trasporto a pagamento, guida sotto effetto di alcol/droghe, guida fuoristrada, traino e imbarco su traghetto senza consenso scritto.",
      },
      {
        title: "5. Assicurazioni & Esclusioni:",
        body: "Il veicolo è coperto da RCA e dalle coperture scelte a pagina 1 (CDW/FDW/PAI/TP). Sono esclusi: pneumatici, cerchi, interni, sottoscocca, perdita chiavi, errato rifornimento e negligenza.",
      },
      {
        title: "6. Incidente o Guasto:",
        body: "In caso di incidente, furto o guasto avvisare immediatamente la società di noleggio e la Polizia. Vietata qualsiasi riparazione non autorizzata.",
      },
      {
        title: "7. Multe e Sanzioni:",
        body: "Tutte le violazioni del codice della strada e multe durante il noleggio sono a carico esclusivo del cliente.",
      },
      {
        title: "8. Pagamenti, Cauzione & Km:",
        body: "Il cliente paga il noleggio, gli extra (seggiolini/booster, consegna aeroporto), eventuali km extra e danni non coperti. La cauzione viene restituita dopo il controllo.",
      },
      {
        title: "9. Proroga:",
        body: "Ogni proroga deve essere approvata almeno 24 ore prima della scadenza. Ritardi oltre 1 ora possono essere addebitati come giornata extra.",
      },
      {
        title: "10. Foro Competente & Privacy:",
        body: "Per ogni controversia è competente il Foro della sede della società in Grecia. I dati sono trattati ai sensi del GDPR e della normativa fiscale greca (AADE/myDATA).",
      },
    ],
  },
  ru: {
    bannerTitle: "АРЕНДНОЕ СОГЛАШЕНИЕ",
    termsBanner: "УСЛОВИЯ АРЕНДЫ АВТОМОБИЛЯ",
    termsHeading: "УСЛОВИЯ АРЕНДЫ АВТОМОБИЛЯ (БЕЗ ВОДИТЕЛЯ)",
    shortDeclaration:
      "Я ПРОЧИТАЛ И ПОЛНОСТЬЮ СОГЛАСЕН С УСЛОВИЯМИ НАСТОЯЩЕГО ДОГОВОРА АРЕНДЫ. В СЛУЧАЕ ОПЛАТЫ БАНКОВСКОЙ КАРТОЙ МОЯ ПОДПИСЬ РАСПРОСТРАНЯЕТСЯ НА ВСЕ ОБЯЗАТЕЛЬСТВА ПО НАСТОЯЩЕМУ ДОГОВОРУ. НИКАКАЯ СТРАХОВКА НЕ ПОКРЫВАЕТ ПОВРЕЖДЕНИЯ ШИН, САЛОНА И ДНИЩА АВТОМОБИЛЯ. ВСЕ ШТРАФЫ ПДД ОПЛАЧИВАЮТСЯ АРЕНДАТОРОМ. ТОПЛИВНАЯ ПОЛИТИКА: ТАКОЙ ЖЕ УРОВЕНЬ / ПОЛНЫЙ–ПОЛНЫЙ.",
    signatureLabel: "Подпись арендатора (Условия приняты)",
    articles: [
      {
        title: "1. Выдача и возврат:",
        body: "Арендатор получил автомобиль в отличном состоянии согласно схеме осмотра на стр. 1 и обязуется вернуть его в согласованное время и место со всеми документами и ключами.",
      },
      {
        title: "2. Водители и права:",
        body: "Автомобилем могут управлять только арендатор и дополнительные водители, указанные в договоре, имеющие действительное водительское удостоверение.",
      },
      {
        title: "3. Топливная политика:",
        body: "Действует правило «Такой же уровень / Полный–Полный». Недостающее топливо оплачивается арендатором.",
      },
      {
        title: "4. Ограничения использования:",
        body: "Строго запрещено: передача третьим лицам, коммерческие перевозки, вождение в состоянии опьянения, езда по бездорожью/пляжам, буксировка и перевозка на пароме без письменного согласия.",
      },
      {
        title: "5. Страховка и исключения:",
        body: "Автомобиль застрахован по обязательному страхованию гражданской ответственности и выбранным на стр. 1 опциям (CDW/FDW/PAI/TP). Страховка не покрывает шины, диски, салон, днище, утерю ключей, неверное топливо и грубую халатность.",
      },
      {
        title: "6. ДТП или поломка:",
        body: "При ДТП, угоне или поломке необходимо немедленно сообщить в компанию и полицию. Самостоятельный ремонт запрещен.",
      },
      {
        title: "7. Штрафы ПДД:",
        body: "Все штрафы за нарушения ПДД и парковку за период аренды оплачиваются исключительно арендатором.",
      },
      {
        title: "8. Оплата, залог и пробег:",
        body: "Арендатор оплачивает аренду, доп. услуги (детские кресла/бустеры, доставка в аэропорт), перепробег и непокрытый ущерб. Залог возвращается после осмотра.",
      },
      {
        title: "9. Продление:",
        body: "Продление аренды должно быть согласовано минимум за 24 часа. Опоздание более 1 часа может быть оплачено как дополнительные сутки.",
      },
      {
        title: "10. Юрисдикция и GDPR:",
        body: "Споры рассматриваются в суде по месту регистрации компании в Греции. Персональные данные обрабатываются согласно GDPR и налоговым нормам Греции (AADE/myDATA).",
      },
    ],
  },
};
