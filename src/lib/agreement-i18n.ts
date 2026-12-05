export type AgreementSecondLang =
  | "en"
  | "de"
  | "fr"
  | "it"
  | "ru"
  | "es"
  | "pt"
  | "nl"
  | "pl"
  | "ro"
  | "bg"
  | "cs"
  | "hu"
  | "sv"
  | "da"
  | "no"
  | "fi"
  | "he";

const SUPPORTED_LANGS = new Set<AgreementSecondLang>([
  "en",
  "de",
  "fr",
  "it",
  "ru",
  "es",
  "pt",
  "nl",
  "pl",
  "ro",
  "bg",
  "cs",
  "hu",
  "sv",
  "da",
  "no",
  "fi",
  "he",
]);

export function resolveAgreementSecondLang(
  bookingLocale?: string | null
): AgreementSecondLang {
  const raw = (bookingLocale || "el").toLowerCase().slice(0, 2);
  if (raw === "iw") return "he";
  const code = raw as AgreementSecondLang;
  if (SUPPORTED_LANGS.has(code)) {
    return code;
  }
  // If booking is Greek ("el") or anything else, second language is English
  return "en";
}

export type AgreementLangPack = {
  dir?: "rtl" | "ltr";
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
  es: {
    bannerTitle: "CONTRATO DE ALQUILER",
    termsBanner: "TÉRMINOS Y CONDICIONES DE ALQUILER",
    termsHeading: "CONDICIONES GENERALES DE ALQUILER (SIN CONDUCTOR)",
    shortDeclaration:
      "HE LEÍDO Y ACEPTO LOS TÉRMINOS Y CONDICIONES DE ESTE CONTRATO DE ALQUILER. EN CASO DE PAGO CON TARJETA, MI FIRMA SE APLICA A TODAS LAS OBLIGACIONES DERIVADAS DE ESTE CONTRATO. NINGÚN SEGURO CUBRE DAÑOS EN NEUMÁTICOS, INTERIOR O BAJOS DEL VEHÍCULO. TODAS LAS MULTAS SON A CARGO DEL ARRENDATARIO. COMBUSTIBLE: MISMO NIVEL / LLENO-LLENO.",
    signatureLabel: "Firma del arrendatario (Condiciones aceptadas)",
    articles: [
      { title: "1. Entrega y Devolución:", body: "El arrendatario recibió el vehículo en perfecto estado según el diagrama de la página 1 y se compromete a devolverlo en el lugar y hora acordados con documentos y llaves." },
      { title: "2. Conductores y Permiso:", body: "El vehículo solo puede ser conducido por el arrendatario y conductores adicionales indicados en el contrato con permiso válido." },
      { title: "3. Política de Combustible:", body: "Política «Mismo nivel / Lleno-Lleno». El combustible faltante se cobrará al arrendatario." },
      { title: "4. Restricciones de Uso:", body: "Se prohíbe subarrendar, transporte remunerado, conducir bajo alcohol/drogas, fuera de carreteras asfaltadas, remolcar o embarcar en ferry sin autorización escrita." },
      { title: "5. Seguros y Exclusiones:", body: "Incluye responsabilidad civil obligatoria y coberturas aceptadas en pág. 1 (CDW/FDW/PAI/TP). Excluye neumáticos, llantas, interior, bajos, pérdida de llaves, combustible erróneo y negligencia." },
      { title: "6. Accidente o Avería:", body: "En caso de accidente, robo o avería, notificar de inmediato a la empresa y a la Policía. Prohibida cualquier reparación sin autorización." },
      { title: "7. Infracciones y Multas:", body: "Todas las multas de tráfico y peajes durante el alquiler son responsabilidad exclusiva del arrendatario." },
      { title: "8. Pagos, Fianza y Kilometraje:", body: "El arrendatario paga el alquiler, extras (sillas infantiles/elevadores, tasa aeropuerto), km adicionales y daños no cubiertos. La fianza se devuelve tras la revisión." },
      { title: "9. Prórroga:", body: "Toda prórroga requiere aprobación previa al menos 24 horas antes. Retrasos superiores a 1 hora pueden cobrarse como día adicional." },
      { title: "10. Jurisdicción y RGPD:", body: "Cualquier disputa se someterá a los tribunales de la sede de la empresa en Grecia. Datos tratados conforme al RGPD y normativa fiscal griega (AADE/myDATA)." },
    ],
  },
  pt: {
    bannerTitle: "CONTRATO DE ALUGUER",
    termsBanner: "TERMOS E CONDIÇÕES DE ALUGUER",
    termsHeading: "CONDIÇÕES GERAIS DE ALUGUER (SEM CONDUTOR)",
    shortDeclaration:
      "LI E ACEITO OS TERMOS E CONDIÇÕES DESTE CONTRATO DE ALUGUER. EM CASO DE PAGAMENTO COM CARTÃO, A MINHA ASSINATURA APLICA-SE A TODAS AS OBRIGAÇÕES DESTE CONTRATO. NENHUM SEGURO COBRE DANOS EM PNEUS, INTERIOR OU PARTE INFERIOR DO VEÍCULO. TODAS AS MULTAS SÃO DA RESPONSABILIDADE DO LOCATÁRIO. COMBUSTÍVEL: IGUAL PARA IGUAL / CHEIO-CHEIO.",
    signatureLabel: "Assinatura do locatário (Termos aceites)",
    articles: [
      { title: "1. Entrega e Devolução:", body: "O locatário recebeu o veículo em ótimo estado conforme a página 1 e compromete-se a devolvê-lo no local e hora acordados com documentos e chaves." },
      { title: "2. Condutores e Carta:", body: "Apenas o locatário e condutores adicionais indicados no contrato com carta de condução válida podem conduzir o veículo." },
      { title: "3. Política de Combustível:", body: "Política «Igual para igual / Cheio-Cheio». Combustível em falta será cobrado ao locatário." },
      { title: "4. Restrições de Uso:", body: "Proibido subalugar, transporte remunerado, conduzir sob álcool/drogas, fora de estrada, rebocar ou embarcar em ferry sem autorização escrita." },
      { title: "5. Seguros e Exclusões:", body: "Coberto por responsabilidade civil e opções da pág. 1 (CDW/FDW/PAI/TP). Exclui pneus, jantes, interior, parte inferior, perda de chaves, combustível errado e negligência." },
      { title: "6. Acidente ou Avaria:", body: "Em caso de acidente, roubo ou avaria, avisar imediatamente a empresa e a Polícia. Proibidas reparações sem autorização." },
      { title: "7. Infrações e Multas:", body: "Todas as multas de trânsito e portagens durante o aluguer são da responsabilidade exclusiva do locatário." },
      { title: "8. Pagamentos, Caução e Km:", body: "O locatário paga o aluguer, extras (cadeiras infantis/boosters, taxa aeroporto), km extras e danos não cobertos. A caução é devolvida após inspeção." },
      { title: "9. Prolongamento:", body: "Qualquer prolongamento exige aprovação com 24h de antecedência. Atrasos acima de 1 hora podem ser cobrados como dia extra." },
      { title: "10. Jurisdição e RGPD:", body: "Foro competente: tribunais da sede da empresa na Grécia. Dados tratados segundo o RGPD e lei fiscal grega (AADE/myDATA)." },
    ],
  },
  nl: {
    bannerTitle: "HUUROVEREENKOMST",
    termsBanner: "ALGEMENE HUURVOORWAARDEN",
    termsHeading: "ALGEMENE HUURVOORWAARDEN (ZELF RIJDEN)",
    shortDeclaration:
      "IK HEB DE VOORWAARDEN VAN DEZE HUUROVEREENKOMST GELEZEN EN GA HIERMEE AKKOORD. BIJ BETALING PER KAART GELDT MIJN HANDTEKENING VOOR ALLE VERPLICHTINGEN UIT DEZE OVEREENKOMST. GEEN ENKELE VERZEKERING DEKT SCHADE AAN BANDEN, INTERIEUR OF ONDERKANT. ALLE VERKEERSBOETES ZIJN VOOR DE HUURDER. BRANDSTOF: GELIJK-AAN-GELIJK / VOL-VOL.",
    signatureLabel: "Handtekening huurder (Voorwaarden geaccepteerd)",
    articles: [
      { title: "1. Aflevering & Inlevering:", body: "De huurder heeft het voertuig in goede staat ontvangen volgens pagina 1 en levert het op de afgesproken tijd en plaats met documenten en sleutels in." },
      { title: "2. Bestuurders & Rijbewijs:", body: "Alleen de huurder en vermelde extra bestuurders met een geldig rijbewijs mogen het voertuig besturen." },
      { title: "3. Brandstofbeleid:", body: "Beleid «Gelijk-aan-gelijk / Vol-vol». Ontbrekende brandstof wordt aan de huurder in rekening gebracht." },
      { title: "4. Gebruiksbeperkingen:", body: "Verboden: onderverhuur, betaald vervoer, rijden onder invloed, off-road rijden, slepen en overtocht per veerboot zonder schriftelijke toestemming." },
      { title: "5. Verzekering & Uitsluitingen:", body: "Inclusief WA-verzekering en gekozen opties op pag. 1 (CDW/FDW/PAI/TP). Uitgesloten: banden, velgen, interieur, onderkant, sleutelverlies, verkeerde brandstof en nalatigheid." },
      { title: "6. Ongeval of Pech:", body: "Meld ongeval, diefstal of pech direct bij het verhuurbedrijf en de politie. Geen reparaties zonder toestemming." },
      { title: "7. Verkeersboetes:", body: "Alle verkeersboetes en tolkosten tijdens de huurperiode zijn volledig voor rekening van de huurder." },
      { title: "8. Betaling, Borg & Kilometers:", body: "De huurder betaalt huur, extra's (kinderzitjes/boosters, luchthaventoeslag), extra km en ongedekte schade. De borg wordt na controle terugbetaald." },
      { title: "9. Verlenging:", body: "Verlenging vereist goedkeuring minstens 24 uur vooraf. Vertraging van meer dan 1 uur kan als extra dag worden berekend." },
      { title: "10. Bevoegde Rechter & AVG:", body: "Geschillen worden voorgelegd aan de rechtbank in Griekenland. Gegevens worden verwerkt volgens de AVG/GDPR en Griekse belastingwetgeving (AADE/myDATA)." },
    ],
  },
  pl: {
    bannerTitle: "UMOWA NAJMU POJAZDU",
    termsBanner: "WARUNKI NAJMU POJAZDU",
    termsHeading: "OGÓLNE WARUNKI NAJMU (BEZ KIEROWCY)",
    shortDeclaration:
      "PRZECZYTAŁEM I AKCEPTUJĘ WARUNKI NINIEJSZEJ UMOWY NAJMU. W PRZYPADKU PŁATNOŚCI KARTĄ MÓJ PODPIS OBOWIĄZUJE DLA WSZYSTKICH ZOBOWIĄZAŃ WYNIKAJĄCYCH Z UMOWY. ŻADNE UBEZPIECZENIE NIE OBEJMUJE OPON, WNĘTRZA I PODWOZIA. WSZYSTKIE MANDATY POKRYWA NAJEMCA. PALIWO: TAKI SAM POZIOM / PEŁNY-PEŁNY.",
    signatureLabel: "Podpis najemcy (Warunki zaakceptowane)",
    articles: [
      { title: "1. Wydanie i Zwrot:", body: "Najemca odebrał pojazd w doskonałym stanie zgodnie ze stroną 1 i zobowiązuje się zwrócić go w uzgodnionym terminie i miejscu z dokumentami i kluczykami." },
      { title: "2. Kierowcy i Prawo Jazdy:", body: "Pojazd mogą prowadzić wyłącznie najemca i wpisani dodatkowi kierowcy posiadający ważne prawo jazdy." },
      { title: "3. Polityka Paliwowa:", body: "Obowiązuje zasada «Taki sam poziom / Pełny-Pełny». Brakujące paliwo obciąża najemcę." },
      { title: "4. Ograniczenia:", body: "Zabrania się podnajmu, przewozu zarobkowego, jazdy pod wpływem alkoholu/narkotyków, jazdy poza drogami asfaltowymi, holowania oraz przepraw promowych bez pisemnej zgody." },
      { title: "5. Ubezpieczenie i Wyłączenia:", body: "Pojazd posiada OC oraz opcje wybrane na str. 1 (CDW/FDW/PAI/TP). Wyłączone są: opony, felgi, wnętrze, podwozie, utrata kluczyków, złe paliwo i rażące niedbalstwo." },
      { title: "6. Wypadek lub Awaria:", body: "W razie wypadku, kradzieży lub awarii należy natychmiast powiadomić wypożyczalnię i Policję. Zakaz napraw bez zgody." },
      { title: "7. Mandaty Drogowe:", body: "Wszelkie mandaty i opłaty drogowe w okresie najmu ponosi wyłącznie najemca." },
      { title: "8. Płatności, Kaucja i Przebieg:", body: "Najemca opłaca wynajem, dodatki (foteliki/podstawki, opłata lotniskowa), nadprogramowe km i nieobjęte szkody. Kaucja zwracana jest po kontroli." },
      { title: "9. Przedłużenie:", body: "Przedłużenie wymaga zgody co najmniej 24 godziny wcześniej. Opóźnienie powyżej 1 godziny może zostać naliczone jako dodatkowy dzień." },
      { title: "10. Jurysdykcja i RODO:", body: "Spory rozstrzygają sądy właściwe dla siedziby firmy w Grecji. Dane przetwarzane są zgodnie z RODO/GDPR i prawem greckim (AADE/myDATA)." },
    ],
  },
  ro: {
    bannerTitle: "CONTRACT DE ÎNCHIRIERE",
    termsBanner: "TERMENI ȘI CONDIȚII DE ÎNCHIRIERE",
    termsHeading: "CONDIȚII GENERALE DE ÎNCHIRIERE (FĂRĂ ȘOFER)",
    shortDeclaration:
      "AM CITIT ȘI ACCEPT TERMENII ȘI CONDIȚIILE PREZENTULUI CONTRACT. ÎN CAZUL PLĂȚII CU CARDUL, SEMNĂTURA MEA SE APLICĂ TUTUROR OBLIGAȚIILOR DIN ACEST CONTRACT. NICIO ASIGURARE NU ACOPERĂ ANVELOPELE, INTERIORUL SAU PARTEA INFERIOARĂ. TOATE AMENZILE SUNT SUPORTATE DE CHIRIAȘ. COMBUSTIBIL: ACELAȘI NIVEL / PLIN-PLIN.",
    signatureLabel: "Semnătura chiriașului (Termeni acceptați)",
    articles: [
      { title: "1. Predare și Returnare:", body: "Chiriașul a primit vehiculul în stare perfectă conform paginii 1 și se obligă să îl returneze la locul și ora stabilite cu actele și cheile." },
      { title: "2. Șoferi și Permis:", body: "Vehiculul poate fi condus doar de chiriaș și șoferii adiționali menționați în contract cu permis valid." },
      { title: "3. Politica de Combustibil:", body: "Politica «Același nivel / Plin-Plin». Combustibilul lipsă va fi facturat chiriașului." },
      { title: "4. Restricții de Utilizare:", body: "Este interzisă subînchirierea, transportul contra cost, condusul sub influența alcoolului/drogurilor, off-road, tractarea și transportul cu feribotul fără acord scris." },
      { title: "5. Asigurări și Excluderi:", body: "Include RCA și opțiunile acceptate la pag. 1 (CDW/FDW/PAI/TP). Nu sunt acoperite: anvelope, jante, interior, dedesubt, pierdere chei, combustibil greșit și neglijență." },
      { title: "6. Accident sau Defecțiune:", body: "În caz de accident, furt sau defecțiune anunțați imediat compania și Poliția. Fără reparații neautorizate." },
      { title: "7. Amenzi Rutiere:", body: "Toate amenzile și taxele de drum din perioada închirierii revin exclusiv chiriașului." },
      { title: "8. Plăți, Garanție și Kilometri:", body: "Chiriașul achită chiria, extraopțiunile (scaune copii/înălțătoare, taxă aeroport), km suplimentari și daunele neacoperite. Garanția se restituie după verificare." },
      { title: "9. Prelungire:", body: "Orice prelungire necesită acord cu cel puțin 24h înainte. Întârzierile peste 1 oră pot fi taxate ca zi suplimentară." },
      { title: "10. Jurisdicție și GDPR:", body: "Litigiile sunt de competența instanțelor din Grecia. Datele sunt prelucrate conform GDPR și legislației fiscale elene (AADE/myDATA)." },
    ],
  },
  bg: {
    bannerTitle: "ДОГОВОР ЗА НАЕМ НА АВТОМОБИЛ",
    termsBanner: "УСЛОВИЯ ЗА НАЕМ НА АВТОМОБИЛ",
    termsHeading: "ОБЩИ УСЛОВИЯ ЗА НАЕМ (БЕЗ ШОФЬОР)",
    shortDeclaration:
      "ПРОЧЕТОХ И ПРИЕМАМ УСЛОВИЯТА НА НАСТОЯЩИЯ ДОГОВОР. ПРИ ПЛАЩАНЕ С КАРТА ПОДПИСЪТ МИ ВАЖИ ЗА ВСИЧКИ ЗАДЪЛЖЕНИЯ ПО ДОГОВОРА. НИКОЯ ЗАСТРАХОВКА НЕ ПОКРИВА ГУМИ, ИНТЕРИОР И ДОЛНА ЧАСТ НА АВТОМОБИЛА. ВСИЧКИ ГЛОБИ СА ЗА СМЕТКА НА НАЕМАТЕЛЯ. ГОРИВО: СЪЩОТО НИВО / ПЪЛЕН-ПЪЛЕН.",
    signatureLabel: "Подпис на наемателя (Условията са приети)",
    articles: [
      { title: "1. Предаване и Връщане:", body: "Наемателят получи автомобила в отлично състояние съгласно стр. 1 и се задължава да го върне в уговореното време и място с документи и ключове." },
      { title: "2. Шофьори и Книжка:", body: "Автомобилът може да се управлява само от наемателя и вписаните допълнителни шофьори с валидна шофьорска книжка." },
      { title: "3. Политика за Гориво:", body: "Важи правилото «Същото ниво / Пълен-Пълен». Липсващото гориво се заплаща от наемателя." },
      { title: "4. Ограничения:", body: "Забраняват се преотдаване, платен превоз, шофиране под алкохол/наркотици, офроуд, теглене и качване на ферибот без писмено съгласие." },
      { title: "5. Застраховки и Изключения:", body: "Включва Гражданска отговорност и избраните опции на стр. 1 (CDW/FDW/PAI/TP). Изключени са гуми, джанти, интериор, шаси, загубени ключове, грешно гориво и небрежност." },
      { title: "6. Инцидент или Повреда:", body: "При ПТП, кражба или повреда уведомете незабавно компанията и Полицията. Без ремонти без разрешение." },
      { title: "7. Глоби и Нарушения:", body: "Всички пътни глоби и такси по време на наема са изцяло за сметка на наемателя." },
      { title: "8. Плащания, Депозит и Пробег:", body: "Наемателят заплаща наема, екстрите (детски столчета/бустери, такса летище), допълнителни км и непокрити щети. Депозитът се връща след оглед." },
      { title: "9. Удължаване:", body: "Удължаването изисква одобрение поне 24 часа предварително. Закъснение над 1 час може да се таксува като допълнителен ден." },
      { title: "10. Юрисдикция и GDPR:", body: "Споровете се решават от съдилищата в Гърция. Данните се обработват съгласно GDPR и гръцкото данъчно право (AADE/myDATA)." },
    ],
  },
  cs: {
    bannerTitle: "SMLOUVA O PRONÁJMU VOZIDLA",
    termsBanner: "PODMÍNKY PRONÁJMU VOZIDLA",
    termsHeading: "VŠEOBECNÉ PODMÍNKY PRONÁJMU (BEZ ŘIDIČE)",
    shortDeclaration:
      "PŘEČETL JSEM A SOUHLASÍM S PODMÍNKAMI TÉTO SMLOUVY O PRONÁJMU. PŘI PLATBĚ KARTOU PLATÍ MŮJ PODPIS PRO VŠECHNY ZÁVAZKY Z TÉTO SMLOUVY. ŽÁDNÉ POJIŠTĚNÍ NEKRYJE PNEUMATIKY, INTERIÉR A PODVOZEK. VŠECHNY POKUTY HRADÍ NÁJEMCE. PALIVO: STEJNÁ HLADINA / PLNÁ-PLNÁ.",
    signatureLabel: "Podpis nájemce (Podmínky přijaty)",
    articles: [
      { title: "1. Předání a Vrácení:", body: "Nájemce převzal vozidlo ve výborném stavu dle str. 1 a zavazuje se jej vrátit v dohodnutý čas a místo s doklady a klíči." },
      { title: "2. Řidiči a Řidičský Průkaz:", body: "Vozidlo smí řídit pouze nájemce a uvedení další řidiči s platným řidičským průkazem." },
      { title: "3. Palivová Politika:", body: "Platí «Stejná hladina / Plná-Plná». Chybějící palivo hradí nájemce." },
      { title: "4. Omezení Užívání:", body: "Zakázáno: podnájem, komerční přeprava, jízda pod vlivem alkoholu/drog, jízda mimo zpevněné cesty, tažení a trajekt bez písemného souhlasu." },
      { title: "5. Pojištění a Výluky:", body: "Zahrnuje povinné ručení a volby na str. 1 (CDW/FDW/PAI/TP). Nekryje pneumatiky, disky, interiér, podvozek, ztrátu klíčů, špatné palivo a nedbalost." },
      { title: "6. Nehoda nebo Porucha:", body: "Při nehodě, krádeži nebo poruše ihned informujte půjčovnu a Policii. Opravy bez souhlasu jsou zakázány." },
      { title: "7. Dopravní Pokuty:", body: "Veškeré dopravní pokuty a mýtné během pronájmu hradí výhradně nájemce." },
      { title: "8. Platby, Kauce a Kilometry:", body: "Nájemce hradí nájemné, doplňky (dětské sedačky/podsedáky, letištní poplatek), kilometry navíc a nekryté škody. Kauce se vrací po kontrole." },
      { title: "9. Prodloužení:", body: "Prodloužení vyžaduje souhlas alespoň 24 hodin předem. Zpoždění nad 1 hodinu může být účtováno jako další den." },
      { title: "10. Jurisdikce a GDPR:", body: "Příslušné jsou soudy v Řecku. Údaje jsou zpracovávány dle GDPR a řeckých daňových předpisů (AADE/myDATA)." },
    ],
  },
  hu: {
    bannerTitle: "GÉPJÁRMŰ BÉRLETI SZERZŐDÉS",
    termsBanner: "BÉRLETI FELTÉTELEK",
    termsHeading: "ÁLTALÁNOS BÉRLETI FELTÉTELEK (SOFŐR NÉLKÜL)",
    shortDeclaration:
      "ELOLVASTAM ÉS ELFOGADOM A BÉRLETI SZERZŐDÉS FELTÉTELEIT. KÁRTYÁS FIZETÉS ESETÉN ALÁÍRÁSOM A SZERZŐDÉSBŐL EREDŐ MINDEN KÖTELEZETTSÉGRE ÉRVÉNYES. EGYETLEN BIZTOSÍTÁS SEM FEDEZI A GUMIABRONCSOK, A BELSŐ TÉR ÉS AZ ALVÁZ KÁRAIT. MINDEN BÍRSÁG A BÉRLŐT TERHELI. ÜZEMANYAG: AZONOS SZINT / TELE-TELE.",
    signatureLabel: "Bérlő aláírása (Feltételek elfogadva)",
    articles: [
      { title: "1. Átadás és Visszaadás:", body: "A bérlő az 1. oldal szerint kifogástalan állapotban vette át a járművet, és vállalja, hogy okmányokkal és kulcsokkal együtt időben visszaszolgáltatja." },
      { title: "2. Vezetők és Jogosítvány:", body: "A járművet kizárólag a bérlő és a szerződésben szereplő, érvényes jogosítvánnyal rendelkező további vezetők vezethetik." },
      { title: "3. Üzemanyag-szabályzat:", body: "«Azonos szint / Tele-Tele» elv érvényes. A hiányzó üzemanyagot a bérlő fizeti." },
      { title: "4. Használati Korlátozások:", body: "Tilos az albérletbe adás, díjköteles szállítás, ittas/bódult vezetés, terepen való közlekedés, vontatás és kompra szállítás írásos engedély nélkül." },
      { title: "5. Biztosítás és Kizárások:", body: "Kötelező felelősségbiztosítás és az 1. oldalon választott opciók (CDW/FDW/PAI/TP). Kizárt: gumiabroncs, felni, belső tér, alváz, kulcsvesztés, félretankolás, gondatlanság." },
      { title: "6. Baleset vagy Meghibásodás:", body: "Baleset, lopás vagy műszaki hiba esetén azonnal értesítse a kölcsönzőt és a rendőrséget. Engedély nélküli javítás tilos." },
      { title: "7. Közlekedési Bírságok:", body: "A bérleti időszak alatti minden bírság és útdíj kizárólag a bérlőt terheli." },
      { title: "8. Fizetés, Kaució és Kilométer:", body: "A bérlő fizeti a bérleti díjat, extrákat (gyerekülés/ülésmagasító, reptéri díj), túlfutást és nem fedezett károkat. A kaució ellenőrzés után visszajár." },
      { title: "9. Hosszabbítás:", body: "Hosszabbításhoz legalább 24 órával korábbi jóváhagyás szükséges. 1 órát meghaladó késés plusz napként számolható fel." },
      { title: "10. Joghatóság és GDPR:", body: "Jogviták esetén a görög bíróságok illetékesek. Az adatkezelés a GDPR és a görög adójog (AADE/myDATA) szerint történik." },
    ],
  },
  sv: {
    bannerTitle: "HYRESAVTAL FÖR FORDON",
    termsBanner: "HYRESVILLKOR",
    termsHeading: "ALLMÄNNA HYRESVILLKOR (UTAN FÖRARE)",
    shortDeclaration:
      "JAG HAR LÄST OCH GODKÄNNER VILLKOREN I DETTA HYRESAVTAL. VID KORTBETALNING GÄLLER MIN UNDERSKRIFT FÖR ALLA ÅTAGANDEN ENLIGT AVTALET. INGEN FÖRSÄKRING TÄCKER SKADOR PÅ DÄCK, INTERIÖR ELLER UNDERREDE. ALLA TRAFIKBÖTER BETALAS AV HYRESTAGAREN. BRÄNSLE: SAMMA NIVÅ / FULL-TILL-FULL.",
    signatureLabel: "Hyrestagarens underskrift (Villkor godkända)",
    articles: [
      { title: "1. Utlämning & Återlämning:", body: "Hyrestagaren har mottagit fordonet i gott skick enligt sida 1 och åtar sig att återlämna det i tid med dokument och nycklar." },
      { title: "2. Förare & Körkort:", body: "Fordonet får endast köras av hyrestagaren och angivna extra förare med giltigt körkort." },
      { title: "3. Bränslepolicy:", body: "«Samma nivå / Full-till-full» gäller. Saknat bränsle debiteras hyrestagaren." },
      { title: "4. Begränsningar:", body: "Förbjudet: vidareuthyrning, yrkestrafik, körning under påverkan av alkohol/droger, terrängkörning, bogsering samt färjetransport utan skriftligt godkännande." },
      { title: "5. Försäkring & Undantag:", body: "Omfattar trafikförsäkring och valda tillägg på sid. 1 (CDW/FDW/PAI/TP). Undantar däck, fälgar, interiör, underrede, förlorade nycklar, feltankning och vårdslöshet." },
      { title: "6. Olycka eller Haveri:", body: "Vid olycka, stöld eller haveri ska uthyraren och polisen omedelbart kontaktas. Inga reparationer utan godkännande." },
      { title: "7. Trafikböter:", body: "Alla trafik- och parkeringsböter under hyresperioden betalas av hyrestagaren." },
      { title: "8. Betalning, Deposition & Mil:", body: "Hyrestagaren betalar hyra, tillval (barnstolar/bälteskuddar, flygplatsavgift), extra km och ej täckta skador. Deposition återbetalas efter kontroll." },
      { title: "9. Förlängning:", body: "Förlängning kräver godkännande minst 24 timmar i förväg. Försening över 1 timme kan debiteras som en extra dag." },
      { title: "10. Jurisdiktion & GDPR:", body: "Tvister avgörs av domstol i Grekland. Personuppgifter behandlas enligt GDPR och grekisk skattelag (AADE/myDATA)." },
    ],
  },
  da: {
    bannerTitle: "LEJEKONTRAKT",
    termsBanner: "LEJEBETINGELSER",
    termsHeading: "GENERELLE LEJEBETINGELSER (UDEN CHAUFFØR)",
    shortDeclaration:
      "JEG HAR LÆST OG ACCEPTERER BETINGELSERNE I DENNE LEJEKONTRAKT. VED KORTBETALING GÆLDER MIN UNDERSKRIFT FOR ALLE FORPLIGTELSER I KONTRAKTEN. INGEN FORSIKRING DÆKKER SKADER PÅ DÆK, INTERIØR ELLER UNDERVOGN. ALLE BØDER BETALES AF LEJER. BRÆNDSTOF: SAMME NIVEAU / FULD-TIL-FULD.",
    signatureLabel: "Lejers underskrift (Betingelser accepteret)",
    articles: [
      { title: "1. Udlevering & Aflevering:", body: "Lejer har modtaget bilen i god stand jf. side 1 og forpligter sig til at aflevere den til aftalt tid og sted med dokumenter og nøgler." },
      { title: "2. Førere & Kørekort:", body: "Bilen må kun føres af lejer og anførte ekstra førere med gyldigt kørekort." },
      { title: "3. Brændstofpolitik:", body: "«Samme niveau / Fuld-til-fuld» gælder. Manglende brændstof opkræves hos lejer." },
      { title: "4. Begrænsninger:", body: "Forbudt: fremleje, erhvervskørsel, spiritus-/narkokørsel, off-road kørsel, bugsering samt færgeoverfart uden skriftlig tilladelse." },
      { title: "5. Forsikring & Undtagelser:", body: "Inkluderer ansvarsforsikring og valgte tilvalg på side 1 (CDW/FDW/PAI/TP). Dækker ikke dæk, fælge, interiør, undervogn, tabte nøgler, fejltankning eller uagtsomhed." },
      { title: "6. Ulykke eller Nedbrud:", body: "Ved ulykke, tyveri eller nedbrud skal udlejer og politi straks kontaktes. Ingen reparation uden godkendelse." },
      { title: "7. Trafikbøder:", body: "Alle trafik- og parkeringsbøder i lejeperioden betales udelukkende af lejer." },
      { title: "8. Betaling, Depositum & Km:", body: "Lejer betaler leje, ekstraudstyr (autostole/selepuder, lufthavnsgebyr), ekstra km og udækkede skader. Depositum refunderes efter kontrol." },
      { title: "9. Forlængelse:", body: "Forlængelse kræver godkendelse mindst 24 timer før. Forsinkelse over 1 time kan opkræves som en ekstra dag." },
      { title: "10. Værneting & GDPR:", body: "Tvister afgøres ved græske domstole. Persondata behandles i henhold til GDPR og græsk skattelovgivning (AADE/myDATA)." },
    ],
  },
  no: {
    bannerTitle: "LEIEAVTALE FOR BIL",
    termsBanner: "LEIEVILKÅR",
    termsHeading: "GENERELLE LEIEVILKÅR (UTEN SJÅFØR)",
    shortDeclaration:
      "JEG HAR LEST OG GODTAR VILKÅRENE I DENNE LEIEAVTALEN. VED KORTBETALING GJELDER MIN SIGNATUR FOR ALLE FORPLIKTELSER I AVTALEN. INGEN FORSIKRING DEKKER SKADER PÅ DEKK, INTERIØR ELLER UNDERSTELL. ALLE BØTER BETALES AV LEIETAKER. DRIVSTOFF: SAMME NIVÅ / FULL-TIL-FULL.",
    signatureLabel: "Leietakers signatur (Vilkår godtatt)",
    articles: [
      { title: "1. Utlevering & Innlevering:", body: "Leietaker har mottatt bilen i god stand iht. side 1 og forplikter seg til å levere den tilbake til avtalt tid og sted med dokumenter og nøkler." },
      { title: "2. Førere & Førerkort:", body: "Bilen kan kun kjøres av leietaker og oppførte tilleggsførere med gyldig førerkort." },
      { title: "3. Drivstoffpolicy:", body: "«Samme nivå / Full-til-full» gjelder. Manglende drivstoff belastes leietaker." },
      { title: "4. Begrensninger:", body: "Forbudt: fremleie, betalt transport, kjøring i påvirket tilstand, kjøring utenfor asfaltvei, tauing og ferge uten skriftlig samtykke." },
      { title: "5. Forsikring & Unntak:", body: "Inkluderer ansvarsforsikring og valgte dekninger på side 1 (CDW/FDW/PAI/TP). Dekker ikke dekk, felger, interiør, understell, tapte nøkler, feilfylling eller uaktsomhet." },
      { title: "6. Ulykke eller Havari:", body: "Ved ulykke, tyveri eller havari må utleier og politi varsles umiddelbart. Ingen reparasjoner uten godkjenning." },
      { title: "7. Trafikkbøter:", body: "Alle trafikk- og parkeringsbøter i leieperioden betales av leietaker." },
      { title: "8. Betaling, Depositum & Km:", body: "Leietaker betaler leie, ekstrautstyr (barneseter/belteputer, flyplassgebyr), ekstra km og udekkede skader. Depositum tilbakebetales etter kontroll." },
      { title: "9. Forlengelse:", body: "Forlengelse krever godkjenning minst 24 timer før. Forsinkelse over 1 time kan belastes som en ekstra dag." },
      { title: "10. Verneting & GDPR:", body: "Tvister avgjøres av domstoler i Hellas. Personopplysninger behandles i samsvar med GDPR og gresk skattelovgivning (AADE/myDATA)." },
    ],
  },
  fi: {
    bannerTitle: "AUTONVUOKRAUSSOPIMUS",
    termsBanner: "VUOKRAEHDOT",
    termsHeading: "YLEISET VUOKRAEHDOT (ILMAN KULJETTAJAA)",
    shortDeclaration:
      "OLEN LUKENUT JA HYVÄKSYN TÄMÄN VUOKRASOPIMUKSEN EHDOT. KORTTIMAKSUSSA ALLEKIRJOITUKSENI KOSKEE KAIKKIA TÄMÄN SOPIMUKSEN VELVOITTEITA. MIKÄÄN VAKUUTUS EI KORVAA RENKAIDEN, SISÄTILOJEN TAI ALUSTAN VAURIOITA. KAIKKI SAKOT MAKSAA VUOKRAAJA. POLTTOAINE: SAMA TASO / TÄYSI-TÄYSI.",
    signatureLabel: "Vuokraajan allekirjoitus (Ehdot hyväksytty)",
    articles: [
      { title: "1. Luovutus & Palautus:", body: "Vuokraaja on vastaanottanut ajoneuvon moitteettomassa kunnossa sivun 1 mukaisesti ja sitoutuu palauttamaan sen sovittuna aikana asiakirjoineen ja avaimineen." },
      { title: "2. Kuljettajat & Ajokortti:", body: "Ajoneuvoa saavat ajaa vain vuokraaja ja sopimukseen merkityt lisäkuljettajat, joilla on voimassa oleva ajokortti." },
      { title: "3. Polttoainekäytäntö:", body: "«Sama taso / Täysi-Täysi» -käytäntö. Puuttuva polttoaine veloitetaan vuokraajalta." },
      { title: "4. Käyttörajoitukset:", body: "Kiellettyä: edelleenvuokraus, maksullinen kuljetus, päihtyneenä ajaminen, maastoajo, hinaus sekä lauttamatkat ilman kirjallista lupaa." },
      { title: "5. Vakuutus & Rajoitukset:", body: "Sisältää liikennevakuutuksen ja sivulla 1 valitut turvat (CDW/FDW/PAI/TP). Ei kata renkaita, vanteita, sisätiloja, alustaa, kadonneita avaimia, väärää polttoainetta tai huolimattomuutta." },
      { title: "6. Onnettomuus tai Vika:", body: "Onnettomuudesta, varkaudesta tai viasta on ilmoitettava heti vuokraamolle ja poliisille. Korjaukset ilman lupaa kielletty." },
      { title: "7. Liikennesakot:", body: "Kaikki vuokra-ajan sakot ja tiemaksut ovat yksinomaan vuokraajan vastuulla." },
      { title: "8. Maksut, Vakuus & Kilometrit:", body: "Vuokraaja maksaa vuokran, lisävarusteet (lastenistuimet/korokkeet, lentokenttämaksu), lisäkilometrit ja korvaamattomat vauriot. Vakuus palautetaan tarkastuksen jälkeen." },
      { title: "9. Jatkaminen:", body: "Jatkaminen vaatii hyväksynnän vähintään 24 tuntia etukäteen. Yli 1 tunnin viivästys voidaan veloittaa lisäpäivänä." },
      { title: "10. Oikeuspaikka & GDPR:", body: "Riidat ratkaistaan Kreikan tuomioistuimissa. Henkilötietoja käsitellään GDPR:n ja Kreikan verolainsäädännön (AADE/myDATA) mukaisesti." },
    ],
  },
  he: {
    dir: "rtl",
    bannerTitle: "הסכם שכירות רכב",
    termsBanner: "תנאי שכירות רכב",
    termsHeading: "תנאים כלליים לשכירות רכב (נהיגה עצמית)",
    shortDeclaration:
      "קראתי ואני מסכים לתנאי הסכם השכירות הזה. במקרה של תשלום בכרטיס אשראי/חיוב, חתימתי להלן חלה על כל ההתחייבויות הנובעות מהסכם זה. שום ביטוח אינו מכסה נזקים לצמיגים, לפנים הרכב או לחלק התחתון של הרכב. כל דוחות התנועה חלים על השוכר. מדיניות דלק: זהה לזהה / מלא-מלא.",
    signatureLabel: "חתימת השוכר (אישור תנאים)",
    articles: [
      { title: "1. מסירה והחזרה:", body: "השוכר קיבל את הרכב במצב תקין ומצוין כמפורט בתרשים בעמוד 1 ומתחייב להחזירו במועד ובמקום שנקבעו יחד עם כל המסמכים והמפתחות." },
      { title: "2. נהגים ורישיון נהיגה:", body: "הרכב יונהג אך ורק על ידי השוכר והנהגים הנוספים הרשומים בהסכם זה המחזיקים ברישיון נהיגה תקף לקטגוריית הרכב." },
      { title: "3. מדיניות דלק:", body: "חלה מדיניות «זהה לזהה / מלא-מלא». יש להחזיר את הרכב עם אותה כמות דלק. דלק חסר יחויב על חשבון השוכר." },
      { title: "4. מגבלות שימוש:", body: "אסור בהחלט: השכרת משנה, הסעת נוסעים בשכר, נהיגה תחת השפעת אלכוהול/סמים, נהיגת שטח (דרכי עפר/חופים), גרירה או עלייה למעבורת ללא אישור בכתב." },
      { title: "5. ביטוח והחרגות:", body: "הרכב מכוסה בביטוח חובה לצד ג' ובכיסויים שנבחרו בעמוד 1 (CDW/FDW/PAI/TP). אין כיסוי לצמיגים, חישוקים, פנים הרכב, מרכב תחתון, אובדן מפתחות, תדלוק שגוי או רשלנות." },
      { title: "6. תאונה או תקלה:", body: "במקרה של תאונה, גניבה או תקלה יש להודיע מיד לחברת ההשכרה ולמשטרה. אין לבצע תיקונים ללא אישור." },
      { title: "7. עבירות תנועה ודוחות:", body: "כל דוחות התנועה, החניה וכבישי האגרה במהלך תקופת השכירות חלים באופן בלעדי על השוכר." },
      { title: "8. תשלומים, פיקדון וקילומטראז':", body: "השוכר ישלם את דמי השכירות, התוספות (כיסאות בטיחות/בוסטרים, דמי שדה תעופה), קילומטרים עודפים ונזקים שאינם מכוסים. הפיקדון יוחזר לאחר בדיקה." },
      { title: "9. הארכת שכירות:", body: "כל הארכה מחייבת אישור מראש לפחות 24 שעות לפני המועד. איחור של מעל שעה עלול להיות מחויב כיום שכירות נוסף." },
      { title: "10. סמכות שיפוט ופרטיות (GDPR):", body: "סמכות השיפוט הבלעדית היא לבתי המשפט ביוון. הנתונים האישיים מעובדים בהתאם ל-GDPR ולחוקי המס ביוון (AADE/myDATA)." },
    ],
  },
};
