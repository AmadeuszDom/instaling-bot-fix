const {post} = require('axios');
const config = require('../config/Config.json');
const {yellow} = require('./printer.js');

function formatReport({failure, questions, words, ms}) {
    const time = `${Math.max(1, Math.round(ms / 60000))} min`;
    if (!failure) {
        return `✅ Instaling: success\n${questions} questions, ${words} new words saved, ${time}`;
    }
    // Błędy puppeteera potrafią mieć wiele linii, a Telegram ma limit długości wiadomości
    const reason = String(failure.err?.message ?? failure.err).split('\n')[0].slice(0, 300);
    return `❌ Instaling: failure\nFailed while ${failure.stage}: ${reason}\n${questions} questions, ${time}`;
}

// Nigdy nie rzuca: problem z Telegramem nie może zepsuć działania bota
async function sendReport(report) {
    const {token, chat_id} = config.telegram ?? {};
    if (!token || !chat_id) return;
    try {
        await post(`https://api.telegram.org/bot${token}/sendMessage`, {chat_id, text: formatReport(report)}, {timeout: 10000});
    } catch (e) {
        // Tylko opis, bo cały błąd axiosa zawiera adres z tokenem
        yellow(`[TELEGRAM] Message not sent: ${e.response?.data?.description ?? e.message}`);
    }
}

module.exports = {
    formatReport,
    sendReport
};
