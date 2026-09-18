'use strict';
window.PALACE = (()=>{
 const rooms=[
 {id:'risk',name:'Riskernas entré',icon:'⚡',object:'en sprucken ratt',theme:'Trafikbrott & ansvar',story:'Du öppnar palatsporten. En jättelik ratt rusar mot en barnvagn men fryser innan kollisionen. På golvet ligger en liten olycka bredvid en enorm risk: deras storlek påminner dig om att följden och oaktsamheten måste bedömas var för sig.',key:'Vad gjorde personen? Hur allvarligt var beteendet? Vad insåg personen?'},
 {id:'sober',name:'Nykterhetsbaren',icon:'◒',object:'ett överdimensionerat provrör',theme:'Rattfylleri & provtagning',story:'Till vänster står en bar som bara serverar provrör. Blodglaset är märkt 0,2 och luftpumpen 0,10. Bakom disken står en medicinflaska med recept, men en vinglande ratt stoppar ändå färden: ordination och förmågan att köra säkert är olika frågor.',key:'Förande, fordon, ämne och påverkan. Håll blod, utandning och klinisk påverkan isär.'},
 {id:'license',name:'Nyckelgalleriet',icon:'⚿',object:'en gigantisk körkortsnyckel',theme:'Behörighet & utländska körkort',story:'Du går vidare till ett galleri där varje körkort är en nyckel. Nyckeln måste passa fordonets lås. Ett tomt släp försöker smita igenom en för liten dörr, men totalvikten är inristad i dörrkarmen och går inte att lasta ur.',key:'Rätt behörighet för rätt fordon. Totalvikt, giltighet och uppsåt prövas var för sig.'},
 {id:'weight',name:'Vågrummet',icon:'⚖',object:'en talande fordonsvåg',theme:'Vikter, släp & last',story:'I nästa rum står en våg med tre skålar: driftklart, högsta tillåtna och just nu. En bokhylla hoppar ur ett släp medan en stor 750-kilosfjäder flyger ovanför. Du fångar bokhyllan och kontrollerar både behörighet, faktisk vikt och lastsäkring.',key:'Totalvikt styr normalt behörigheten. Faktiska vikter och tekniska gränser kontrolleras separat.'},
 {id:'garage',name:'Förbudsgaraget',icon:'⊘',object:'en bom med flera hänglås',theme:'Körförbud, skatt & registrering',story:'Garagedörren har flera lås: besiktning, registrering, skatt och försäkring. En bokad besiktning kan öppna ett lås, men de andra sitter kvar. På väggen hänger en kort karta till besiktningen och en annan till verkstaden: först måste du veta vilket förbud du prövar.',key:'Identifiera varje hinder. Ett undantag från en regel upphäver inte de andra.'},
 {id:'road',name:'Trafikgården',icon:'↗',object:'en roterande vägskylt',theme:'Hastighet, regler & utrustning',story:'Genom garaget kommer du till en gård där tre hastighetsskyltar tävlar om att vara lägst. Ett bälte sveper över en jättes axel, en cykel väntar vid överfarten och däcken lämnar djupa spår i marken. Du läser både miljön, fordonet och den aktuella situationen.',key:'Trafikmiljö + fordon + omständigheter. Skyltad hastighet är aldrig en skyldighet att hålla den farten.'},
 {id:'report',name:'Rapportskrivarens rum',icon:'▤',object:'en penna stor som en lyktstolpe',theme:'Ordningsbot & avrapportering',story:'En enorm penna skriver bara det du faktiskt observerat. Identitetskortet fungerar som dörrnyckel och en signatur blir till en domarklubba. En klocka visar gärningstid, en annan skrivtid; de vägrar låta dig blanda ihop dem.',key:'Händelse, person, roll, bevisning och rätt handläggning. Skilj observation från slutsats.'},
 {id:'strategy',name:'Utsiktstornet',icon:'◎',object:'en kompass med fyra armar',theme:'Strategi, taxi & återhämtning',story:'Sist går du upp i tornet. Kompassens fyra armar pekar mot olika delar av trafikarbetet, och målen står på en separat tavla. Bredvid står en taxibil och en vilobänk: verksamhetens kontroller och din egen återhämtning behöver också få en plats.',key:'Håll mål och fokusområden isär. Lär dig innehållet i just det underlag frågan gäller.'}
 ];
 const scenes=`
vt22-1|En barnvagn stannar en sprucken ratt på 40 centimeters avstånd. Ratten ropar ”medveten risk!” innan någon har krockat.
vt22-2|Tre små missar ligger på en våg: en ouppmärksam krock, en väjningsmiss och ett plötsligt dimmoln. De blir inte automatiskt en jättestor vårdslöshet.
vt22-3|Ett blodglas med 0,2 promille och en luftpump med 0,10 mg/l åker i en bil med en vaken förare.
vt22-4|Fyra måltavlor visar ett skyddat hjärta, en upptäckt tjuv, ett tryggt kvarter och polisens egen säkerhetsbok.
vt22-5a|En missad kalender släpper fram bilen längs två korta snören: ett till besiktningen och ett till reparationsverkstaden.
vt22-5b|En obetald skatteräkning låser bommen. Besiktningsbiljetten passar inte i skattelåset.
vt22-5c|En skyltlös bil följer ett kort snöre till polisens provisoriska skyltverkstad.
vt22-6|En novemberkalender står på bar asfalt med två däck som båda stämplar 1,6 mm.
vt22-7|En moped med romerska siffran II jonglerar en 1-kW-glödlampa och en 25-skylt.
vt22-8a|En bromsad husvagn bär en 80-skylt på taket och duckar för ännu lägre vägskyltar.
vt22-8b|Ett efterfordon släpar en stor 30-skylt. LGF-triangeln vägrar ensam säga vilket fordon det är.
vt22-9a|En AM-nyckel passar inte personbilens lås. Färska domar ligger på en egen hög bredvid.
vt22-9b|En penna ritar en förare, en bil och ett saknat behörighetslås på en karta med klockslag.
vt22-9c|En nyköpt bil möter gamla återfall. En våg väger förebyggande behov mot uppenbar oskälighet.
vt22-10a|Två jättesiffror, 2 700 och 3 000, slår ihop till 5 700 och fastnar i B96-dörren märkt 4 250.
vt22-10b|Föraren bär en tankebubbla märkt uppsåt. Uthyraren har två fickor: uppsåt och oaktsamhet.
vt22-11a|Cykelöverfartens B8-skylt reser sig ur sina vägmarkeringar som en portal.
vt22-11b|En B8-skylt och markeringar håller ihop en farthållande 30-port. En ensam 30-skylt ramlar omkull.
vt22-11c|En bil bugar för cykeln som är ute på eller just ska ut på överfarten.
vt22-12a|En kalender hoppar 14 månader och landar på månadens sista ruta, inte på samma datum.
vt22-12b|När besiktningsmånadens sista blad faller ner slår nästa månads förbudsbom igen av sig själv.
vt22-12c|Bilen följer korta snören till besiktning och reparation. Snöret till shopping är avklippt.
vt22-13a|Ett bälte bläddrar i sin bruksregel medan en separat domarklubba visar ansvarsregeln.
vt22-13b|Ett jättelikt bälte går sträckt över axeln till motsatt höft. Under armen sitter en stängd dörr.
vt22-14|Tre skyltar står i trappa: situationens fart, vägens fart och fordonets fart. Den lägsta håller i ratten.
dk1-1a|Fyra olika lås hänger på samma bil. En 15 år gammal dom försöker hoppa över bevisvågen men stoppas.
dk1-1b|Tre pelare bär ordet grov: återkallelse, vanemässighet och annat grovt. Riktvärdena är en karta, ingen automat.
dk1-1c|En påställningsknapp tar bort avställningslåset. Försäkringsavgiften står kvar och besiktningslåset är fortfarande stängt.
dk1-2a|En lånad bil har separata besiktnings- och skattelås. BE-nyckeln öppnar bara behörighetsdörren.
dk1-2b|Ägaren har två tankefickor. Föraren måste bära den tända lampan ”kände till”, inte bara ”borde”.
dk1-2c|En kamera fryser registerbilden medan en tvåmånaderskalender hänger bredvid registreringsskyltarna.
dk1-3a|Alkohol och narkotika går på samma vingliga väg. Varje misstanke har ändå sin egen bevislåda.
dk1-3b|Blodglaset visar 0,5 men en stor trafikfara välter bordet. Grovhetsfrågan stannar inte vid siffran.
dk1-3c|En narkotikapartikel simmar i blodet. Ett recept står bredvid, men en vinglande ratt bevakar körförmågan.
dk1-3d|Två stora strålkastare lyser på avsevärd påverkan och påtaglig trafikfara; ingen drogsiffra står på väggen.
dk1-4a|En backande bil knuffar en parkerad bil och försöker smita undan sin namnskylt och hjälpväska.
dk1-4b|En penna ritar olyckan och den uteblivna hjälpen på en karta med tid och plats.
dk1-5a|En sömnig ratt passerar flera blinkande trötthetsvarningar före trädet.
dk1-5b|Pennan ritar trötthetssignaler före färden, själva körningen och möjliga andra orsaker på en tidslinje.
dk1-5c|Bilens ägare och räckets ägare håller var sin skadad sak. Förbipasserande står utanför ägarvågen.
dk1-6|Ett afghanskt körkort passerar fyra grindar: giltighet, språk, foto och en folkbokföringskalender på ett år.
dk1-7|En avställd bil följer ett kort snöre till närmaste besiktning. Verkstadens egen dörr är stängd för denna biljett.
dk1-8|En 750-kilosfjäder flyger fritt; ett tyngre släp måste tillsammans med bilen rymmas i 3 500-lådan.
dk1-9|En cykel kör in i C1-skyltens röda stoppvägg. Även cykeln är ett fordon.
dk1-10a|En motorcykel döljer sitt effektkort bakom ryggen. Du kan inte välja minsta nyckeln från utseendet.
dk1-10b|Ett bilsläp håller tomma viktetiketter. Ingen får fylla dem med gissningar.
dk1-11|En missad besiktning öppnar de korta vägarna till besiktning och reparation, men andra lås kontrolleras först.
dk1-12a|En gul provisorisk skylt får bokstäverna inpräglade med en hammare.
dk1-12b|En grön saluvagnsskylt visar upp en biljett med ett särskilt tillåtet ändamål.
dk1-12c|En gul taxiskylt skriver svarta tryckta tecken innanför sin svarta ram.
dk1-12d|Två rader på en liten skylt står mellan en motorcykel och en moped I utan att välja sida.
dk1-13|En gammal kursbok med siffran 6 står bakom glas. Vägens hastighetsskylt står framför och gäller fortfarande.
dk1-14a|Ett barn cyklar på sin egen cykel bredvid en förälder. De delar inte samma cykelsadel.
dk1-14b|En vuxen cykelförare håller en hjälm över barnpassagerarens huvud.
dk1-15|Ett tyskt EES-körkort kliver förbi ettårsklockan men måste fortfarande visa sin giltighetsstämpel.
dk1-16a|En 1 000-wattsmotor försöker gömma sig i en elcykel. En moped II frågar först efter konstruktiv hastighet.
dk1-16b|En 20/250-elsparkcykel lämnar en gammal 2022-bok och möter gångbanans stängda grind.
dk1-16c|Tramporna visar assistans men vägrar avslöja effektetiketten. Klassningen väntar på den uppgiften.
dk1-17|Fyra kompassarmar visar trafiksäkerhet, trygghet, yrkestrafik och brott på väg.
dk1-18|Bältet vilar vid tre stationer: backning, de särskilda begränsade områdena och stillastående.
dk1-hastighet-a|En husvagn håller sin 80-skylt framför vägens 100-skylt och visar upp bromskortet.
dk1-hastighet-b|En lastbil delar sig i lätt och tung. Först efter registreringskortet väljs hastighet på motorvägen.
dk1-hastighet-c|En skåpbil tar av sin kaross som en mask och visar den registrerade fordonsklassen.
dk1-19-s17|En karta med plats och datum öppnar dörren till STFS.
dk1-20-s17|B8, markeringarna och en utformad 30-port bildar tillsammans cykelöverfarten.
2023-1|B-nyckeln passar 3 500-dörren, men vågen skriker om 160 kilos överlast på släpet.
2023-2-a|En 750-fjäder och en gemensam 3 500-låda visar de två vägarna till lätt släp.
2023-2-b|Tre vågskålar visar driftklar bil, största tillåtna last och hjulens belastning just nu.
2023-3|Vindrutetorkarna lägger sig ner i regnet och en trafikfarobom faller. Solen kräver en ny bedömning.
2023-4|En moped tänder sin lampa och knäpper hjälmen. Den större boten äter bara halva den mindre.
2023-5-a|En D1-buss räknar 16 passagerarstolar och mäter sig mot en åttameterslinjal.
2023-5-b|En tiometersbuss fastnar under D1-linjalen och hämtar D-nyckeln.
2023-5-c|En 4 500-kiloskombination fastnar i B96-porten och öppnar BE-porten.
2023-5-d|C1-porten stannar vid 7 500. Den tyngre lastbilen hämtar C och tar med en lätt släpvagn.
2023-5-e|En tung motorcykel visar tre A2-etiketter: 35 kW, 0,2 kW/kg och ursprungseffekt.
2023-5-f|En stor lastbil över C1-gränsen drar ett släp över 750 och behöver CE-nyckeln.
2023-5-g|En lätt lastbil lyfter en 750-fjäder genom B-dörren trots att summan når 4 250.
2023-6|En jättepenna granskar identitet, fordon, händelse, mätning och godkännande i fem lådor.
2023-7|En taxi visar legitimation, tillstånd, pris och utrustning som biljetter vid olika kontrollstationer.
2023-8|Transportstyrelsens kalender låser körkortet under spärrtiden. Polisens tillfälliga hand är en annan symbol.
2023-9|En tung lastbil utan släp håller en 90-skylt på motorvägen och en 80-skylt utanför.
2023-10|Vedkärran väger lite just nu men totalviktsetiketten sitter fast. Bilens dubbar ropar efter släpets dubbar.
2023-11|En lykta pekar ut exakt sitt fel för pennan. En godkänd signatur bevakas av en särskild rättelsedörr.
2023-12|En 80-husvagn rusar i 99, tappar en bokhylla och visar slitna däck: tre olika bedömningar står på rad.
2023-13|En mörk cykel möter både lampkontroll och C1-vägg; samma infart ska inte bli dubbla väggar.
2023-14|B96-nyckeln passar 4 000-lådan, men vågen kräver att 300 kilo lyfts av.
2023-15|En kalender fäller en bom automatiskt; en inspektör fäller en annan efter ett farligt fel.
2023-16|En taxiförarlegitimation försöker gömma sig under sätet men lyfts upp i ljuset.
2023-17|En fartmätare vrids ned medan fler nyktra förare kliver in i trafiken.
2023-18|En 4 500-etikett sitter kvar när lasten lyfts av. B96-nyckeln passar fortfarande inte.
2023-19-a|En stoppskylt står ensam på en tom väg och kräver ändå stopp.
2023-19-b|En liten plåtskada vägs separat från hur allvarligt föraren brustit i omsorg.
2023-19-c|Rödljuset lyser över två separata lådor: vårdslöshet och vållande till kroppsskada.
2023-20|En stödjande kollega, en säng och en hjälptelefon står bredvid varandra vid vilobänken.
2024-1-a|En 4 000-låda med släp över 750 låses upp av B96.
2024-1-b|En 750-fjäder lyfts genom B-porten tillsammans med bilen, trots summan 4 250.
2024-1-c|En lätt släpvagn visar sin totalviktsetikett på 750 eller mindre för B-nyckeln.
2024-1-d|3 700 och ett släp över 750 gör B-dörren för trång; B96 öppnar.
2024-2|Hastighet och skatt har var sin botlåda. Den påställda bilens försäkring ligger i avgiftslådan.
2024-3-a|En spårvagn kör in genom samma dörr till grov vårdslöshet som motordrivna fordon.
2024-3-b|Två händer påverkar en ratt. Handledarens roll måste prövas utan att eleven blir osynlig.
2024-3-c|En farlig ratt fryser precis före kollisionen. Olyckan behöver inte hinna ske.
2024-3-d|En liten ouppmärksamhet måste passera den höga tröskeln ”i väsentlig mån”.
2024-3-e|Två brott får egna bevislådor. Båda måste fyllas med sina egna rekvisit.
2024-4|En bil stannar på fel ställe vid ena skylten och inte alls vid den andra. Pennan ritar skillnaden.
2024-5|En omkörande bil möter ett blockerat körfält medan majkalendern skakar loss dubbarna.
2024-6|En trasig halvljuslampa och en missad besiktningskalender håller var sin bedömningslapp.
2024-7|En 3 500-låda innehåller bilen på 2 300 och lämnar 1 200 till husvagnen.
2024-8-a|En vanlig cykel står utanför motordrivna fordonens rattfylleridörr men har andra trafikregler kvar.
2024-8-b|En flaska utan alkoholettikett får ratten att vingla och möter kontrollen av betryggande körning.
2024-8-c|Föraren ser de faktiska omständigheterna i en spegel; det exakta mätvärdet är vänt bort.
2024-8-d|Avsevärd påverkan och påtaglig fara står bredvid promillemätaren på grovhetsvågen.
2024-8-e|Rattfylleri och vårdslöshet försöker dela jacka. Brottens grader och kopplingen avgör om båda får plats.
2024-9|Fyra kompassarmar pekar på säkerhet, trygghet, yrkestrafik och brott på väg.
2024-10|Besiktningskalendern visar korta vägar till besiktning och reparation; shoppingvägen är stängd.
2024-11|Handledaren bär förarnyckeln och hänger upp övningskörningsskylten.
2024-12|En signatur öppnar tre olika dörrar: genast återta, rätta skrivfel eller domstolspröva. Dörrarna får inte blandas ihop.
2024-13|En lastpall visar olika riskbilder: personfara, fallande gods och föreskriftsbrist. Pennan väljer den verkliga bilden.
2024-14|Den vuxne cyklisten sätter hjälmen på barnpassageraren och tänder lampan; barnet får ingen bot.
2024-15|Vägen fångar en människa som snubblar. Misstag ska inte leda till död eller allvarlig skada.
2024-16|Ett tomt släp bär en oföränderlig 4 350-etikett för ekipaget och ett eget besiktningslås.
2024-17-a|Ett körkort ligger hemma, men behörigheten finns i registret och identiteten fastställs genast.
2024-17-b|En extra tablett ramlar utanför receptets ram och en dubbelseende ratt stannar vid grovhetsvågen.
2024-18|En avställd bil bär tre separata lappar: ljusanvändning, avställning och försäkring. Skattelappen kräver en egen prövning.
2024-19|En avställd bil följer närmaste besiktningssnöret med försäkring i fickan och alla andra lås kontrollerade.
2024-20|En berättelse går från en annan persons stol till utredarens ryggsäck och gör den tung.
quick-01|En körkortsnyckel öppnar förarens lås; registrering, skatt och försäkring har andra nycklar.
quick-02|Fem hänglås sitter på samma garageport. Ett öppnat lås lämnar fyra kvar.
quick-03|En missad besiktningskalender fäller bommen utan att någon behöver trycka på en knapp.
quick-04|Ett kort snöre går från det inträdda körförbudet till reparationsverkstaden.
quick-05|En inspektör ser ett farligt fel och fäller bommen direkt. Ingen vanlig verkstadsbiljett öppnar den.
quick-06|Ett olastat släp med trasiga bromsar kryper till reparation bakom en stor 30-skylt.
quick-07|Två korta kartor: den ena pekar till besiktningen, den andra börjar uttryckligen på reparationsplatsen.
quick-08|En oregistrerad bil får en registreringsbesiktningsbiljett, inte en allmän kontrollbesiktningsbiljett.
quick-09|En besiktningsbokning viftar som en biljett som måste följa med och visas upp.
quick-10|En avställd bil hittar närmaste besiktning med kortast lämpliga snöre och försäkring i fickan.
quick-11|En avställd bil försöker byta besiktningsbiljetten mot service, men luckan stänger.
quick-12|En avställd bil tar på sig försäkringsskölden innan den rullar ut i trafik.
quick-13|En tillfällig registreringsskylt har en biljett med särskilda villkor, inte ett frikort.
quick-14|En grön saluvagnsskylt försöker åka på semester men stoppas av ändamålsvakten.
quick-15|En verkstadsnyckel passar inte automatiskt licensdörren. Verksamhetskrets och tillåten färd har olika lås.
quick-16|En obetald skattelapp låser bommen även när besiktningsbiljetten viftar.
quick-17|En beviljad anståndsstämpel öppnar skattelåset. En ansökan utan stämpel gör det inte.
quick-18|En gammal skatteskuld kliver bort från användningsbommen men ligger kvar i skuldhögen.
quick-19|En bil får ny ägare men skattelåset följer inte automatiskt med ut genom dörren.
quick-20|Skatteverket håller medgivandestämplen. Förarens egen brådskande klocka kan inte stämpla.
quick-21|En skyltlös bil följer kortaste lämpliga snöret till polisens provisoriska skylt.
quick-22|En cykelhållare gömmer skylten, så en föreskriven extra skylt kliver fram och går att läsa.
quick-23|En 750-kilosfjäder lyfts genom B-porten även när summan med bilen blir 4 250.
quick-24|Lasten hoppar ur släpet, men totalviktssiffrorna sitter fast med superlim.
quick-25|B96-nyckeln öppnar 4 000-porten, men släpets etikett säger fortfarande tungt.
quick-26|En krock är liten på ena vågskålen; den väsentliga omsorgsbristen prövas på den andra.
quick-27|En cyklist går in i vårdslöshetsrummet men stoppas vid den snävare dörren till grov vårdslöshet.
quick-28|En ratt med grov oaktsamhet svävar över oskadad egendom. Skada behöver inte hinna inträffa.
quick-29|En onödig jättepropp blockerar vägen. En nödvändig stoppkloss bedöms annorlunda.
quick-30|Dörr 2 väntar bakom dörr 1: den får användas först när gärningen inte straffas genom ettan.
quick-31|Föraren bär uppsåt i tankebubblan. Tillåtarens och villkorsbrottets fickor rymmer även oaktsamhet.
quick-32|En utlånare lämnar nyckeln till en obehörig förare och granskas i en egen spegel.
quick-33|Återkallelse, vanemässighet och annat grovt står på tre pelare; en glömd plånbok gör det inte.
quick-34|Ett 0,2-promilleglas i blodrött står bredvid en 0,10-mg/l-luftpump.
quick-35|Ett recept öppnar ordinationsundantagets dörr men den vinglande ratten stoppar fortfarande osäker körning.
quick-36|En låg siffra på glaset står bredvid en förare som ändå inte kan köra betryggande.
quick-37|Ett fordon byggt för gående släpper förbi två mätregler men möter fortfarande kontroll av körförmågan.
quick-38|En labbrock räcker inte: experimentbilen måste visa det föreskrivna tillståndet.
quick-39|Tre stora lampor lyser: koncentration, avsevärd påverkan och påtaglig fara. Helhetsvågen väger dem.
quick-40|En oskyldig trafikant har ändå en hjälpväska och namnskylt efter olyckan.
quick-41|En olycksplats håller kvar hjälpväskan, namnbrickan och berättelsen om händelsen.
quick-42|Dörr nummer 6 är igenmurad. Grovt rattfylleri står vid 4 a och förverkande vid 7.
quick-43|Ett fordon vägs mellan att förebygga fortsatt brott och att förverkandet inte får vara uppenbart oskäligt.
quick-44|Gamla trafikbrott läggs på vågen, men de kan inte själva trycka på en automatisk förverkandeknapp.
quick-45|Olovligt brukande går till Brottsbalkens hus; olovlig körning stannar i trafikbrottshuset.
quick2-01|En godkänd signatur förvandlas till en domarklubba: en lagakraftvunnen dom.
quick2-02|Ett styrkt ID-kort öppnar botrummets dörr. Ett erkännande utan ID gör det inte.
quick2-03|Munnen säger nej medan pennan vill skriva ja. Förnekandet stoppar ordningsboten.
quick2-04|Alla kända brott läggs på samma bedömningsbord innan handläggning väljs.
quick2-05|Ett enskilt anspråk sitter som en stoppkloss framför ordningsboten.
quick2-06|Ett hinder vid vägkanten pekar vidare till kontor eller rapport, men övriga villkor följer med.
quick2-07|Inspektören lämnar sitt protokoll till en annan utbildad polis; rätt förordnande följer med.
quick2-08|Gärningsklockan står vid händelsen och skrivklockan vid pennan. De har olika visare.
quick2-09|Tre kartnålar visar gärningsplats, stoppplats och skrivplats. Pennan väljer den rätta.
quick2-10|Ett brev går till den aktuella postlådan i stället för en okontrollerad adressetikett.
quick2-11|Förarhatten, ägarhatten och brukarhatten hänger på skilda krokar.
quick2-12|Ekipagets 80-skylt ställs framför vägens 90-skylt.
quick2-13|En tom blankettlucka fylls först när kod, gärning, roll och belopp stämmer med katalogen.
quick2-14|En 2 000-sedel står hel medan 1 500 och 1 000 viks på mitten: tillsammans 3 250.
quick2-15|En tom stol visar kontorsföreläggande. Kontorets väggar avgör inte om personen är närvarande.
quick2-16|Åtta kalenderblad ger rådrum. Ett tydligt nej kan inte gömmas bakom bladen.
quick2-17|En nordisk bostad står på kartan; passets nationalitetsstämpel är inte samma sak.
quick2-18|En betalning kan gå mot godkännande men förverkandets låda står utanför betalningsdörren.
quick2-19|Utredningsväskan packas innan rådrumsklockan börjar vänta på ett svar.
quick2-20|Tre kalenderblad märkta månader börjar räknas vid godkännandet; åttadagarsklockan står separat.
quick2-21|En redan signerad bot får halva betalningen inom tre månader och tre nya månader för resten.
quick2-22|Laser, genomsnitt och efterföljande har tre tydligt skilda mätlådor.
quick2-23|En särskilt utbildad rättelsepenna möter en spärr som hindrar den från att höja straffet.
quick2-24|En bevislåda måste fyllas även när arbetsvägen är kort.
quick2-25|Snabbare lagföring går på ett spår och regeln om utredning utan förundersökning på ett annat.
quick2-26|Ett utredningskuvert och ett delgivningskuvert har olika etiketter och får inte bytas.
quick2-27|Kollegans ögon lämnar sin berättelse i kollegans egen observationsbok.
quick2-28|En försvararstol, en tystnadssymbol och ett begripligt språk öppnar förhörsrummet.
quick2-29|Dagsbotslådan frågar efter ekonomi; penningbotslådan har ett annat system.
quick2-30|En kamera fryser fordonets registeruppgifter vid rätt kontrolltid.
quick2-31|Brukarhatten frågar: vem disponerar, hur länge och med vilket ansvar?
quick2-32|Ett däck visar exakt sin brist för mätstickan och kameran.
quick2-33|Ett bälte syns genom en kikare. Pennan vägrar rita detaljer som kikaren inte såg.
quick2-34|En karta, en pil och en kalender visar var, i vilken riktning och när hastighetsregeln gäller.
quick2-35|Efterföljandets gamla kurskort ligger bakom glas och får inte bli en allmän operativ instruktion.
quick2-36|En ofärdig bevispusselbit lämnas till förundersökningsledaren för rätt komplettering.
quick2-37|Förarens tankebubbla fylls med mottagen information om körkort, återkallelse och spärrtid.
quick2-38|Bevisade tidigare körningar står på datumstämplade kort; sökträffar kan inte ersätta korten.
quick2-39|Ettårsklockan skiljer länderna åt. Förenade kungariket och Färöarna går genom en särskild dörr.
quick2-40|En övervakningsfilm visar också sina luckor. Pennan får inte måla över avbrotten.
quick2-41|Blodprovet är en bevisflaska, inte en automatisk hiss till grovt rattfylleri.
quick2-42|En tidslinje radar upp körning, stopp, dryck och prov, med mängd och styrka på egna lappar.
quick2-43|En narkotikapartikel måste visas i blodglaset för blodrekvisitet; urinkoppen står på ett annat bord.
quick2-44|Körningen och intaget får var sin klocka och var sin misstankelåda.
quick2-45|En förebyggande hand tar tillfälligt nycklarna vid konkret risk. Beslag och förverkande står på andra hyllor.
`;
 const cue=Object.fromEntries(scenes.trim().split('\n').map(x=>{const i=x.indexOf('|');return [x.slice(0,i),x.slice(i+1)];}));
 function roomFor(q){const c=q.category.toLowerCase();if(q.exam==='quickquiz2'&&!/rattfylleri|olovlig/.test(c))return 'report';if(/rattfylleri|tbl 4/.test(c))return 'sober';if(/vikter|släp/.test(c))return 'weight';if(/behörighet|olovlig|tbl 3/.test(c))return 'license';if(/körförbud|registrering|saluvagn|skatt|ingripande|regelverk/.test(c))return 'garage';if(/ordningsbot|förutsättningar|blankett|godkännande|utredning|bevisning/.test(c))return 'report';if(/strategi|beteende|taxi/.test(c))return 'strategy';if(/trafikbrott|tbl/.test(c))return 'risk';return 'road';}
 const used={};
 const counts={};for(const q of window.EXAM_DATA.questions){const id=roomFor(q);counts[id]=(counts[id]||0)+1;}
 const questions=window.EXAM_DATA.questions.map(q=>{
   const room=roomFor(q),index=used[room]||0;used[room]=index+1;
   const landmarkIndex=Math.floor(index*6/counts[room]),anchorIndex=index-Math.ceil(landmarkIndex*counts[room]/6);
   const landmark=window.STORYBOOK[room].landmarks[landmarkIndex],anchor=window.MEMORY_ANCHORS[anchorIndex];
   const correct=q.correct||[0];
   const choiceAnswer=q.choices?.length?correct.map(i=>q.choices[i]).join('\n'):'';
   let core=q.exam.startsWith('quick')?choiceAnswer:q.answer;
   if(q.id==='vt22-2')core='Exempel på normalfall: sammanstötning i tätort på grund av bristande uppmärksamhet; missad högerregel, väjningsplikt eller för kort avstånd; plötsligt ändrade yttre förhållanden som dimma eller bländande sol. En tillfällig missbedömning eller olycka räcker inte ensam. Medvetet risktagande eller andra allvarliga omständigheter kan ändra bedömningen.';
   const sentences=q.answer.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)||[q.answer];
   const boundary=sentences.filter(s=>/undantag|däremot|dock|inte |endast|förutsätt|om |men |krävs|saknas/.test(s)).join(' ').trim();
   const trap=q.change||sentences.filter(s=>/inte |skilj|blanda|saknas|däremot|dock|utan |endast/.test(s)).slice(-2).join(' ').trim()||'Svara på just den situation som beskrivs. Förklara varför ditt svar gäller och vilka uppgifter det bygger på.';
   return {...q,room,station:index+1,landmarkIndex,anchorIndex,landmark:landmark.name,anchor:anchor.name,location:`${landmark.name} → ${anchor.name}`,memory:cue[q.id],core,exceptionText:boundary||'Inget särskilt undantag är beskrivet i just detta svar. Det betyder inte att regeln saknar undantag.',trap,checks:(q.checkpoints||[]).filter(p=>!/^.*(?:§|FDEF|TSFS)\.?$/.test(p))};
 });
 return {rooms,questions,cueCount:Object.keys(cue).length,version:'1.1.0'};
})();
