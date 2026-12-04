# Trafikpalatset

En separat studiewebbplats för trafiktentan: berättelser, ett minnespalats med åtta rum och aktiv återkallning med egna ord.

- Alla 216 frågor från Trafiktenta version 2.2.0: VT22, Dk1, Växjö 2023/2024 och båda snabbquizen.
- 216 individuella minnesbilder, fasta adresser och möjlighet att skriva egna bilder.
- Version 1.1: åtta illustrerade rum, 24 berättelsescener och 48 klickbara hållpunkter. Varje fråga har ett eget minnesföremål på sin hållpunkt.
- Återkallningsläge döljer frågans minnesbild. Lär och testa en hållpunkt i taget, eller följ länken från en fråga till dess exakta plats.
- Lärläge, testläge, papperstenta med dolt facit, självbedömning, svaga områden och daglig repetition.
- Inga krav på exakta paragrafnummer. Inga automatiska tentapoäng.
- Framsteg lagras lokalt i webbläsaren. Säkerhetskopior kan exporteras; import återställer resultat och egna minnesbilder men behåller pågående pass.

Källbank: https://github.com/denniswessman-hub/trafiktenta-vaxjo/tree/7504adebdcd89a4975659863cd98c9fa22398bb6 hämtad 2026-09-18. Källans frågor, svar och bilder är bevarade. Minnesbilderna är påhittade pedagogiska stöd, inte sakuppgifter. Ursprungsmallar och rättsliga förtydliganden visas separat. Ingen ny fullständig rättsgranskning av alla frågor har gjorts. Se källförklaring i webbplatsen.

Fördelningen 20/30/50 presenteras som en studierutin (2 min berättelse, 3 min placering, 5 min återkallning), inte som en uppmätt metodgaranti. Ingen koppling till eller medverkan av Jonas von Essen påstås.

Statisk webbplats utan byggsteg. Publicera huvudgrenens rot med GitHub Pages. Öppna via en lokal webbserver för förhandsvisning. `node tests.cjs` verifierar innehåll och repetitionslogik.

Google Fonts används för typsnitt; systemtypsnitt fungerar som reserv. Inga analysverktyg eller AI-tjänster används. Ingen automatisk rättsbevakning eller synkronisering mellan enheter.

De åtta statiska rumsillustrationerna har skapats med den inbyggda bildgeneratorn; webbplatsen anropar ingen AI-tjänst. Bildfiler och fullständiga bildbeskrivningar: [IMAGE-PROMPTS.md](IMAGE-PROMPTS.md). Utförd verifiering: [QA.md](QA.md).
