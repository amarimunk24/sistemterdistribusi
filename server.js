// server.js
const WebSocket = require('ws');

// Inisialisasi WebSocket server pada port 8080
const wss = new WebSocket.Server({ port: 8080 });

// Menyimpan daftar klien berdasarkan topik
// { "Suhu": Set(client1, client2), "CPU": Set(client1), "RAM": Set(...) }
const topics = {
    Suhu: new Set(),
    CPU: new Set(),
    RAM: new Set()
};

wss.on('connection', (ws) => {
    console.log('🟢 Klien baru terhubung ke Broker');

    ws.on('message', (messageAsString) => {
        const data = JSON.parse(messageAsString);
        const { action, topic, payload } = data;

        if (action === 'subscribe') {
            if (topics[topic]) {
                topics[topic].add(ws);
                console.log(`📥 Klien berlangganan ke metrik: [${topic}]`);
            }
        } 
        else if (action === 'unsubscribe') {
            if (topics[topic]) {
                topics[topic].delete(ws);
                console.log(`❌ Klien berhenti memantau: [${topic}]`);
            }
        } 
        else if (action === 'publish') {
            console.log(`📢 Menerima Data -> [${topic}]: ${payload}`);
            
            // Broadcast data HANYA ke klien yang berlangganan topik tersebut
            if (topics[topic]) {
                topics[topic].forEach(client => {
                    if (client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify({ topic, payload }));
                    }
                });
            }
        }
    });

    ws.on('close', () => {
        // Bersihkan klien dari semua topik saat terputus
        for (let t in topics) {
            topics[t].delete(ws);
        }
        console.log('🔴 Klien terputus dari Broker');
    });
});

console.log('🚀 Broker Monitoring berjalan di ws://localhost:8080');