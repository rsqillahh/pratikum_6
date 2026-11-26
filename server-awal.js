console.log(`Muh. Afif Hamka         F5512520058
I Gede Yhoga Pramana    F5512520067
Iman Nugraha            F5512520079
Faith Razqy Allefra     F5512520057
Risqillah Dwi Rinanty   F5512520056
`);

const http = require('http');
const server = http.createServer((req, res) => {
 console.log(req.method, req.url);
 res.statusCode = 200;
 res.setHeader('Content-Type', 'text/plain; charset=utf-8');
 res.end('Halo dari server Node.js pertama saya');
});
server.listen(3000, () => {
 console.log('Server berjalan di http://localhost:3000');
});