/*
  Vragen en antwoorden van de ECKU-vraagbaak (stand 1 januari 2027).
  Iets aanpassen of toevoegen? Alleen dit bestand hoeft te veranderen.
  c = onderwerp, v = vraag, a = antwoord, t = extra zoekwoorden, b = bronnen
  In een antwoord: een regel die met "- " begint is een opsommingspunt, **zo** is vet.
*/
(function () {
  var ACM = ['ACM ConsuWijzer', 'https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen'];
  var MC_STOP = ['Milieu Centraal', 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnestroom-als-de-saldering-stopt-dit-moet-je-weten/'];
  var MC_ZELF = ['Milieu Centraal', 'https://www.milieucentraal.nl/energie-besparen/zonnepanelen/meer-zonnestroom-zelf-verbruiken/'];
  var MC_ISO = ['Milieu Centraal', 'https://www.milieucentraal.nl/energie-besparen/isoleren-en-besparen/alles-over-isoleren/'];
  var MC_SPOUW = ['Milieu Centraal', 'https://www.milieucentraal.nl/energie-besparen/isoleren-en-besparen/spouwmuurisolatie/'];
  var MC_WARM = ['Milieu Centraal', 'https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/'];
  var MC_TEST = ['Milieu Centraal', 'https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/verwarmingstest-is-jouw-huis-klaar-voor-een-warmtepomp/'];
  var RVO_ZON = ['RVO', 'https://www.rvo.nl/onderwerpen/zonne-energie/bespaar-op-uw-energierekening'];
  var RVO_ISDE = ['RVO: ISDE voor woningeigenaren', 'https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren'];
  var RVO_2027 = ['RVO: wijzigingen 2027', 'https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2027'];
  var LOKET = ['Energieloket zoeken', 'https://www.verbeterjehuis.nl/vind-jouw-energieloket/'];
  var CB_BAT = ['Consumentenbond', 'https://www.consumentenbond.nl/zonnepanelen/thuisbatterij'];
  var HANS = ['De Tips van Hans (ECKU)', ''];

  var S = 'Salderen en zonnepanelen', B = 'Thuisbatterij', I = 'Isoleren', W = 'Verwarmen',
      G = 'Subsidies', E = 'ECKU';

  window.ECKU_VRAGEN = [
    { c: S, v: 'Wat verandert er nu salderen is gestopt?', t: 'einde salderingsregeling 2027 afgeschaft verrekenen', b: [ACM, MC_STOP],
      a: 'De salderingsregeling is op 1 januari 2027 gestopt. Stroom die je aan het net levert, wordt niet meer weggestreept tegen je verbruik. Je krijgt er een **terugleververgoeding** voor, en die is veel lager dan wat je zelf voor stroom betaalt.\nStroom die je direct zelf gebruikt, levert nog wel het volle voordeel op.' },
    { c: S, v: 'Hoeveel krijg ik voor stroom die ik teruglever?', t: 'terugleververgoeding minimum tarief prijs opbrengst cent kwh', b: [ACM, RVO_ZON, MC_STOP],
      a: 'Tot 2030 is de vergoeding minimaal **50% van de kale leveringsprijs** (zonder energiebelasting en btw).\nDaar gaan vaak terugleverkosten vanaf. Volgens Milieu Centraal houd je bij de meeste leveranciers netto ongeveer **1,25 cent per kWh** over. Kijk in je contract wat jouw leverancier rekent.' },
    { c: S, v: 'Wat zijn terugleverkosten?', t: 'kosten boete betalen leverancier', b: [ACM],
      a: 'Dat zijn kosten die je leverancier rekent om jouw teruggeleverde stroom te verwerken, per kWh of als vast bedrag. Ze moeten redelijk zijn en duidelijk uitgelegd worden. Ze kunnen hoger zijn dan de vergoeding die je krijgt.\nVind je de kosten niet redelijk? Neem eerst contact op met je leverancier en meld het daarna bij ACM ConsuWijzer.' },
    { c: S, v: 'Ik heb een vast contract. Mag ik nog salderen?', t: 'contract looptijd doorlopend vaste prijs', b: [ACM],
      a: 'De wettelijke regeling is gestopt. Het kan zijn dat **jouw contract** je nog recht geeft op salderen: kijk dat na of vraag het je leverancier.\nBij een vast contract mag de leverancier de terugleververgoeding niet tussentijds aanpassen.' },
    { c: S, v: 'Mag mijn leverancier mijn contract zomaar veranderen?', t: 'opzeggen overstappen wijzigen hogere kosten opzegboete', b: [ACM],
      a: 'Hogere terugleverkosten, of overgaan van salderen naar terugleveren, mag alleen als je contract dat toestaat. Staat het er niet in, dan mag je **kosteloos opzeggen**.\nBij een variabel contract kan de vergoeding wijzigen als dat in de voorwaarden staat, en je krijgt dat minstens een maand van tevoren te horen.\nStap je om een andere reden tussentijds over, kijk dan eerst of er een opzegvergoeding geldt.' },
    { c: S, v: 'Waar let ik op als ik een nieuw contract kies?', t: 'vergelijken leveranciers beste overstappen energiecontract', b: [ACM],
      a: 'Vergelijk altijd drie dingen samen:\n- de leveringsprijs zonder belastingen\n- de terugleververgoeding\n- de terugleverkosten (die worden vaak over het hoofd gezien)\nECKU beveelt geen leverancier aan.' },
    { c: S, v: 'Wat moet ik nu controleren op mijn jaarnota?', t: 'meterstanden afrekening jaarwisseling januari', b: [ACM],
      a: 'Je leverancier moet je verbruik en teruglevering uitsplitsen in vóór en na de jaarwisseling. Noteer de meterstanden van rond 1 januari 2027 en controleer daarmee je jaarnota.' },
    { c: S, v: 'Zijn zonnepanelen nog de moeite waard?', t: 'terugverdientijd rendement investeren kopen opbrengst', b: [MC_STOP, ACM],
      a: 'Voor de meeste huishoudens wel. Panelen gaan ongeveer 25 jaar mee en de terugverdientijd zonder salderen is volgens de meeste onderzoeken ongeveer 10 jaar.\nMilieu Centraal rekent per jaar op ongeveer:\n- 6 panelen: €170 voordeel\n- 8 panelen: €190 voordeel\n- 10 panelen: €260 voordeel' },
    { c: S, v: 'Kan ik mijn panelen beter uitzetten of weghalen?', t: 'omvormer uitschakelen verwijderen afkoppelen', b: [MC_STOP],
      a: 'Bij een vast of variabel contract meestal niet: de stroom die je zelf gebruikt is gratis, en uitzetten op een zonnige dag kost je juist geld. Weghalen kost ook geld.\nUitzondering: als terugleveren je per saldo geld kost, bijvoorbeeld bij negatieve prijzen met een dynamisch contract. Dan kan het slim zijn de omvormer tijdelijk te laten terugregelen.' },
    { c: S, v: 'Wat is een dynamisch contract en is dat iets voor mij?', t: 'uurprijzen negatieve prijzen flexibel', b: [ACM],
      a: 'Bij een dynamisch contract verandert de prijs per uur of zelfs per kwartier. Dat kan voordelig zijn als je veel stroom kunt gebruiken op goedkope momenten, bijvoorbeeld voor een elektrische auto of warmtepomp.\nLet op: bij negatieve prijzen kan terugleveren geld kosten, en op dure uren betaal je meer.' },
    { c: S, v: 'Hoe gebruik ik meer van mijn eigen zonnestroom?', t: 'eigen verbruik tips wasmachine vaatwasser droger overdag', b: [MC_ZELF],
      a: 'Zonder iets te doen gebruik je ongeveer 30% zelf. Dit helpt:\n- Wasmachine, vaatwasser en droger overdag laten draaien met de startuitstel-knop\n- Niet alles tegelijk starten\n- Een elektrische auto thuis laden als de zon schijnt (tot ongeveer 50% eigen gebruik)\n- Het buffervat van een warmtepomp overdag opwarmen (40 tot 50%)\nKoop geen onzuinige apparaten alleen om stroom op te maken.' },
    { c: S, v: 'Kan ik met mijn zonnestroom warm water maken?', t: 'boiler warmtepompboiler zonneboiler zonnestroomboiler', b: [MC_ZELF],
      a: 'Dat kan, maar het voordeel is vaak beperkt.\n- Een elektrische boiler of warmwaterkraan kun je met een tijdklok overdag laten verwarmen.\n- Een zonnestroomboiler kost ongeveer €3.000, krijgt geen subsidie en is minder zuinig dan een warmtepomp.\nGebruik je veel warm water, dan is een warmtepomp meestal de betere keuze.' },
    { c: S, v: 'Is de airco gebruiken op zonnestroom slim?', t: 'koelen zomer hitte', b: [MC_ZELF],
      a: 'Als je toch koelt, doe het dan overdag: dan gebruik je je eigen stroom en belast je het net minder. Houd eerst de warmte buiten met zonwering, isolatie en ventilatie.' },
    { c: S, v: 'Ik huur mijn woning. Wat betekent dit voor mij?', t: 'huurder verhuurder corporatie eigen haard', b: [MC_STOP],
      a: 'Huurders hebben minder voordeel van zonnepanelen dan eigenaren, vooral als de verhuurder kosten doorrekent in huur of servicekosten. Bekijk wat je voor de panelen betaalt en ga daarover in gesprek met je verhuurder.\nProbeer daarnaast zoveel mogelijk stroom overdag te gebruiken.' },

    { c: B, v: 'Loont een thuisbatterij?', t: 'accu opslag terugverdienen kosten rendabel', b: [MC_ZELF, CB_BAT],
      a: 'Meestal niet. Een batterij kan je eigen gebruik verhogen van ongeveer 30% naar 60%, maar kost duizenden euro\'s. Volgens Milieu Centraal en de Consumentenbond verdien je dat meestal niet terug binnen de levensduur van ongeveer 15 jaar.\nWees kritisch bij verkopers die een terugverdientijd van 3 tot 5 jaar beloven.' },
    { c: B, v: 'Kan ik mijn zomerstroom in een batterij bewaren voor de winter?', t: 'accu seizoen onafhankelijk zelfvoorzienend', b: [MC_ZELF],
      a: 'Nee. Een thuisbatterij is daarvoor veel te klein. Hij bewaart stroom van overdag voor de avond. In de winter is er weinig zonnestroom over om op te slaan.' },
    { c: B, v: 'Werkt een thuisbatterij bij een stroomstoring?', t: 'accu noodstroom uitval', b: [MC_ZELF],
      a: 'De meeste niet. Dat kan alleen met een speciale noodstroomfunctie. Vraag er vooraf naar.' },
    { c: B, v: 'Is een thuisbatterij veilig?', t: 'accu brand brandgevaar plaatsen rookmelder', b: [CB_BAT],
      a: 'De kans op brand is klein, maar niet nul.\n- Kies bij voorkeur een LFP-batterij, die is stabieler\n- Plaats hem koel en goed geventileerd\n- Hang een rookmelder in dezelfde ruimte\n- Laat hem installeren door een gecertificeerde installateur' },
    { c: B, v: 'Ik word gebeld of er staat iemand aan de deur met een batterij-aanbod', t: 'verkoper telefonisch colportage oplichting', b: [ACM, CB_BAT],
      a: 'Ga er niet op in. Koop nooit een thuisbatterij aan de deur of aan de telefoon. Vraag zelf rustig offertes aan bij gecertificeerde installateurs.' },

    { c: I, v: 'Waar begin ik met isoleren?', t: 'isoleren isolatie volgorde eerste stap dak muur vloer glas koud huis gasverbruik', b: [MC_ISO, LOKET],
      a: 'Begin bij de delen die nog niet geïsoleerd zijn en grenzen aan ruimtes die je verwarmt: dak, muren, vloer of ramen. Ga je toch verbouwen, neem isoleren dan meteen mee.\nZorg dat je huis goed geventileerd blijft.\nEen goed geïsoleerd huis verbruikt gemiddeld ongeveer 800 m³ gas per jaar, een slecht geïsoleerd huis ongeveer 1.900 m³.' },
    { c: I, v: 'Wat betekenen Rd-, Rc- en U-waarde?', t: 'isolatiewaarde begrippen r-waarde', b: [HANS],
      a: '- **Rd-waarde**: hoe goed een isolatiemateriaal warmte tegenhoudt (hoger is beter)\n- **Rc-waarde**: hetzelfde voor een hele muur, dak of vloer (hoger is beter)\n- **U-waarde**: hoeveel warmte iets doorlaat, vooral bij glas (lager is beter)' },
    { c: I, v: 'Hoeveel scheelt beter glas?', t: 'enkel dubbel hr++ triple ramen beglazing', b: [HANS],
      a: 'Hoe lager de U-waarde, hoe minder warmte er verdwijnt:\n- Enkel glas: ongeveer 5,8\n- Dubbel glas: ongeveer 2,9\n- HR+ glas: ongeveer 1,6\n- HR++ glas: ongeveer 1,2\n- Triple glas: ongeveer 0,6\nEnkel glas laat bijna tien keer zoveel warmte door als triple glas.' },
    { c: I, v: 'Welke kleine maatregelen kan ik zelf nemen?', t: 'goedkoop tocht folie voorzetramen huurder besparen gas', b: [HANS],
      a: '- Voorzetramen of isolatiefolie op de kozijnen\n- Deuren tussen kamers dichthouden\nDeze maatregelen houden extra lagen stilstaande lucht vast, en dat remt het warmteverlies.' },
    { c: I, v: 'Waar moet ik op letten bij spouwmuurisolatie?', t: 'spouw vleermuizen kruipruimte ventilatie vocht muur', b: [MC_SPOUW],
      a: '- Vooraf moet je kunnen aantonen dat er geen beschermde dieren, zoals vleermuizen, in de spouw zitten\n- Na isolatie kan de kruipruimte soms niet meer via de spouw ventileren. Het bedrijf moet dan voor nieuwe ventilatie zorgen\n- Denk ook aan de vloer: daarmee voorkom je warmteverlies langs de rand' },

    { c: W, v: 'Is mijn huis klaar voor een warmtepomp?', t: '50 graden test cv ketel geschikt', b: [MC_TEST],
      a: 'Doe de **50-gradentest** op een koude dag (rond het vriespunt):\n- Zet de temperatuur van het verwarmingswater op de ketel op 50 graden\n- Laat het water uit de kraan op minstens 60 graden staan\n- Open de radiatorkranen in de kamers die je verwarmt\n- Laat de thermostaat gelijk staan en probeer dit 3 tot 5 dagen\nBlijft het warm, dan is je huis waarschijnlijk geschikt. Zo niet, kijk dan eerst naar isolatie of radiatoren.\nDe test is voor HR-ketels. Gaat de ketel steeds kort aan en uit, zet hem dan terug.' },
    { c: W, v: 'Wat is het verschil tussen een hybride en een volledige warmtepomp?', t: 'all-electric elektrisch gas van het gas af', b: [MC_WARM],
      a: 'Een **hybride** warmtepomp werkt samen met je cv-ketel: de warmtepomp doet het op zachte dagen, de ketel springt bij als het koud is.\nEen **volledig elektrische** warmtepomp vervangt de ketel. Daarvoor moet je huis goed geïsoleerd zijn en zijn soms grotere radiatoren of vloerverwarming nodig.' },
    { c: W, v: 'Hoe verbruik ik minder gas met mijn cv-ketel?', t: 'temperatuur lager instellen thermostaat inregelen besparen', b: [MC_TEST],
      a: 'Een lagere watertemperatuur op de ketel kan gas besparen. Doe eerst de 50-gradentest om te zien wat jouw huis aankan. Verlaag nooit de temperatuur van het kraanwater onder de 60 graden, vanwege legionella.\nEen energiecoach van ECKU kan met je meekijken.' },

    { c: G, v: 'Welke subsidie is er voor isolatie en warmtepompen?', t: 'isde rvo geld vergoeding aanvragen', b: [RVO_ISDE, RVO_2027],
      a: 'De landelijke subsidie heet **ISDE** en is voor woningeigenaren die zelf in hun huis wonen. Onder meer voor isolatie, warmtepomp, zonneboiler en aansluiting op een warmtenet.\nVoor 2027 kun je aanvragen vanaf **dinsdag 5 januari, 12.00 uur**. Aanvragen worden op volgorde van binnenkomst behandeld.' },
    { c: G, v: 'Moet ik subsidie vooraf of achteraf aanvragen?', t: 'isde termijn maanden zelf doen factuur foto voorwaarden', b: [RVO_ISDE],
      a: 'Bij de ISDE voor woningeigenaren **achteraf**, uiterlijk 24 maanden na de installatie.\n- Laat het werk door een bedrijf doen; zelf installeren telt niet\n- Bewaar de factuur (met meldcode) en het betaalbewijs\n- Maak een foto van elke isolatiemaatregel\n- Controleer vooraf de voorwaarden, zoals de minimale isolatiewaarde\nNeem je binnen 24 maanden een tweede isolatiemaatregel, dan is het bedrag voor isolatie hoger.' },
    { c: G, v: 'Wat verandert er in 2027 aan de subsidie?', t: 'isde wijzigingen bedragen glas spouw warmtepomp', b: [RVO_2027],
      a: '- Spouwmuurisolatie: €6 per m² (was €5,25)\n- HR++ glas: €30 per m² (was €25)\n- Triple glas met nieuwe kozijnen: €55 per m² (was €111)\n- Lucht-water warmtepompen krijgen minder subsidie\n- Elektrisch koken krijgt geen subsidie meer\nKocht je een warmtepomp of triple glas vóór 1 januari 2027, dan kan het oude bedrag gelden. Bewaar het aankoopbewijs.' },
    { c: G, v: 'Heeft de gemeente Uithoorn ook regelingen?', t: 'gemeentelijke subsidie lening energieloket de kwakel', b: [['Uithoorn doet duurzaam', 'https://www.uithoorn.nl/Home/Uithoorn_doet_duurzaam'], LOKET],
      a: 'Regelingen van de gemeente veranderen regelmatig. Kijk op de duurzaamheidspagina van de gemeente of zoek je energieloket. ECKU denkt graag met je mee.' },

    { c: E, v: 'Wat is ECKU?', t: 'energiecooperatie de kwakel uithoorn doel missie', b: [],
      a: 'ECKU is de energiecoöperatie van en voor bewoners en ondernemers in Uithoorn en De Kwakel, opgericht in december 2025. We werken samen aan een duurzame en aardgasvrije gemeente.' },
    { c: E, v: 'Hoe word ik lid en wat kost het?', t: 'aanmelden lidmaatschap contributie prijs', b: [['Aanmeldformulier', '#lid-worden']],
      a: 'Lid worden kost **€12 per jaar**. Vul het aanmeldformulier op deze site in.' },
    { c: E, v: 'Kan ik hulp krijgen van een energiecoach?', t: 'advies aan huis gratis afspraak', b: [['Contact', '#contact']],
      a: 'Ja. De energiecoaches van ECKU kijken met je mee naar je woning. Neem contact op via het contactformulier of mail naar info@ecku.nl.' },
    { c: E, v: 'Wat doet ECKU in de Legmeer?', t: 'gasloos van het gas af 2041 wijk werkgroep', b: [['Jaarplan 2027', '#jaarplan']],
      a: 'ECKU ondersteunt bewoners van de Legmeer om in 2041 gasloos te worden. Er komt een werkgroep. In het Jaarplan 2027 lees je wat er gepland is.' }
  ];
})();
