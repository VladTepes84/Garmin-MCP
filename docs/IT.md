# Guida rapida

Garmin MCP aggiunge a un assistente compatibile due strumenti di sola lettura: uno per sonno, HRV e frequenza a riposo, l’altro per attività sportive. Non serve una nuova dashboard né un computer sempre acceso.

1. Scarica o clona questo repository. Con Node.js 22 o successivo, esegui `npm test`: usa dati sintetici e non richiede chiavi.
2. Crea la tua chiave in [Garmin Connect](https://connect.garmin.com/app/settings/personalApiToken) dopo aver letto le condizioni. Conservala in un gestore password.
3. Pubblica il tuo Worker seguendo il [README](../README.md). Salva chiave Garmin e token MCP separato come segreti Cloudflare, mai nel repository o in chat.
4. Collega l’indirizzo HTTPS del tuo Worker con il percorso `/mcp`. Per ChatGPT consulta la [guida OAuth](OAUTH.md); per gli altri client, vedi [le istruzioni per i client](CLIENTS.md).

Esempio: «Leggi il sonno e la HRV di ieri. Dimmi quali valori mancano». Una richiesta copre fino a 28 giorni e restituisce al massimo 20 attività. Dati mancanti non significano zero. Nessuna scrittura di allenamenti, nessuna traccia GPS e nessuna analisi di serie, ripetizioni o pesi.
