# Guida rapida

Garmin MCP aggiunge a un assistente compatibile cinque strumenti di sola lettura per accedere ai 28 endpoint documentati della Garmin Connect Personal API, dalle attività ai dati di salute. Non serve una nuova dashboard né un computer sempre acceso.

1. Scarica o clona questo repository. Con Node.js 22 o successivo, esegui `npm ci && npm test && npm run test:oauth`: usa dati sintetici e non richiede chiavi.
2. Crea la tua chiave in [Garmin Connect](https://connect.garmin.com/app/settings/personalApiToken) dopo aver letto le condizioni. Conservala in un gestore password.
3. Pubblica il tuo Worker seguendo il [README](../README.md). Salva chiave Garmin e token MCP separato come segreti Cloudflare, mai nel repository o in chat.
4. Collega l’indirizzo HTTPS del tuo Worker con il percorso `/mcp`. Per ChatGPT consulta la [guida OAuth](OAUTH.md); per gli altri client, vedi [le istruzioni per i client](CLIENTS.md).

Esempio: «Analizza la mia ultima attività in piscina vasca per vasca: calcola il passo sulle vasche attive e mostra le pause registrate a parte». La copertura dipende dall’orologio e dai dati sincronizzati. Consulta il [catalogo delle API](PERSONAL-API.md) per limiti e paginazione. Nessuna scrittura di allenamenti o esportazione di tracce GPS. I dati mancanti non sono zero.
