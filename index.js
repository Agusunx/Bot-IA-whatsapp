const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const Groq = require('groq-sdk');

// --- TU CLAVE GROQ ---
const groq = new Groq({ apiKey: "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" });

const client = new Client({ authStrategy: new LocalAuth() });

client.on('qr', (qr) => qrcode.generate(qr, { small: true }));
client.on('ready', () => console.log('✅ Bot TOTAL (Matriz + Vínculos + IA General) ACTIVO 🚀'));

client.on('message', async (message) => {
    const texto = message.body.toLowerCase();
    const chat = await message.getChat();

    // Ignoramos grupos para que no responda a todo el mundo sin querer
    // (Si querés que funcione en grupos, borrá la línea de abajo)
    if (chat.isGroup) return;

    // --- 1. MATRIZ INDIVIDUAL (Místico) ---
    if (texto.startsWith('matriz ')) {
        console.log(`👤 Matriz solicitada por: ${message.from}`);
        try {
            const consulta = message.body.slice(7);
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `Eres un experto en 'Matriz del Destino'.
                        REGLAS DE ORO:
                        1. NO expliques matemáticas ni cuentas. Ve directo al significado.
                        2. Si preguntan amor/dinero, enfócate en eso.
                        3. Tono: Español Neutro, místico pero claro.`
                    },
                    { role: "user", content: consulta }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.6,
            });
            await message.reply(chatCompletion.choices[0]?.message?.content);
        } catch (e) { console.log(e); }
    }

    // --- 2. VÍNCULO DE PAREJA (Relaciones) ---
    else if (texto.startsWith('vinculo ')) {
        console.log(`💘 Vínculo solicitado por: ${message.from}`);
        try {
            const consulta = message.body.slice(8);
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `Eres experto en Sinastría (Compatibilidad).
                        REGLAS DE ORO:
                        1. NO expliques cuentas matemáticas.
                        2. Analiza: Conexión (lo bueno), Conflicto (lo malo) y Consejo.
                        3. Tono: Español Neutro, objetivo y directo.`
                    },
                    { role: "user", content: `Analiza este vínculo: ${consulta}` }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.6,
            });
            await message.reply(chatCompletion.choices[0]?.message?.content);
        } catch (e) { console.log(e); }
    }

    // --- 3. IA GENERAL (Para todo lo demás) ---
    // Responde dudas de facultad, cocina, datos, etc.
    else if (texto.startsWith('ia ') || texto.startsWith('pregunta ')) {
        console.log(`🧠 Pregunta General de: ${message.from}`);
        try {
            // Limpiamos el comando inicial
            let pregunta = message.body;
            if(texto.startsWith('ia ')) pregunta = message.body.slice(3);
            if(texto.startsWith('pregunta ')) pregunta = message.body.slice(9);

            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `Eres una Inteligencia Artificial avanzada y útil.
                        
                        TU OBJETIVO:
                        Ayudar al usuario con CUALQUIER duda (Técnica, Académica, Cotidiana o Espiritual).
                        
                        CÓMO RESPONDER:
                        - Sé directo, servicial y claro.
                        - Idioma: Español Neutro.`
                    },
                    { role: "user", content: pregunta }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.5,
            });
            await message.reply(chatCompletion.choices[0]?.message?.content);
        } catch (e) { console.log(e); }
    }
});

client.initialize();