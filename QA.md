# Testprotokoll – version 1.1.0

Testat lokalt före publicering 2026-09-18.

- Automatiska kontroller: 216 frågor och ursprungliga fråge-ID:n; 216 unika rum/hållpunkt/föremål-adresser; åtta rum med tre scener och sex hållpunkter vardera; alla bildreferenser finns; varje hållpunkt har 2–9 unika föremål.
- Befintliga kontroller för repetitionsintervall, ledtrådar, daglig prioritering, flersvarsfråga och slumpning går igenom. JavaScript-filerna passerar syntaxkontroll.
- Samtliga åtta rum öppnade i Chrome: bild laddad i full originalupplösning, sex hållpunkter, tre scenknappar, korrekt markerat kapitel och ingen horisontell överströmning.
- Nästa scen byter berättelse och markerad hållpunkt. Hållpunkt och föremål byter till rätt fråga. Sista föremålet på en hållpunkt med nio frågor nås korrekt.
- Återkallningsläget tar bort både minnesbild och kärnsvar från frågans panel. Visa-knappen återställer dem. Nästa föremål döljer dem igen.
- Lärpass för en hållpunkt innehåller bara dess frågor. Testpass startar utan ledtråd/facit. Ledtråd visar rätt illustration och föremål; självbedömning efter ledtråd markeras som svar med stöd.
- Länken från träningsfråga/fördjupning till rummet väljer exakt rätt hållpunkt och föremål.
- Egen minnesbild sparad, sidan omladdad och samma text kontrollerad i både frågan och rummet.
- Tidigare lokala testresultat och dagens repetitionsresultat finns kvar. Lagringsnyckeln och fråge-ID:n är oförändrade. Inga produktionsresultat ändrades av testerna.
- Mobilstorlekar 390 × 844 och 360 × 800: visuell granskning av berättelsen, klickbara hållpunkter och frågepanelen. Ingen horisontell överströmning. Tangentbordsåtkomliga knappar och textalternativ till bildens hållpunkter finns.
- Övningstenta med sex frågor: inget facit eller minnesstöd före inlämning; eget svar bevarat efter omladdning; sex facit öppnas först efter inlämning.
- Inga JavaScript-fel eller varningar i webbläsarens logg under testpasset.
- Två upptäckta visuella fel åtgärdade och kontrollerade igen: aktiv kapitelmarkering och kontrasten på snäckans/nyckelns symboler.

Källfrågor, källsvar och repetitionslogik är oförändrade (`source-data.js` och `learning.js`). Mobilkontrollen gäller webbläsarens storleksanpassning, inte ett separat test på fysisk telefon. Illustrationer och berättelser är minnesstöd; detta är ingen ny fullständig rättsgranskning av frågebanken.
