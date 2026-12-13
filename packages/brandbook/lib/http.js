/**
 * http.js — минимальный HTTPS-клиент для Figma API (без зависимостей).
 */

const https = require('node:https');

function request(url, { headers = {}, timeoutMs = 15000, method = 'GET', body = null } = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, { method, headers }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        let json = null;
        try {
          json = data ? JSON.parse(data) : null;
        } catch {
          json = null;
        }
        resolve({ status: res.statusCode, body: data, json, headers: res.headers });
      });
    });
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error(`Таймаут ${timeoutMs} мс: ${url}`));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

module.exports = { request };
