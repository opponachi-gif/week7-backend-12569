import http from 'http';

const hostname = 'localhost';
const PORT = 3000;

const server = http.createServer((req, res) => {
    const path = req.url;
    const method = req.method;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (method === 'GET') {
        switch (path) {
            case '/':
                res.statusCode = 200;
                res.end(`<h1>หน้าหลัก</h1><p>ยินดีต้อนรับสู่เว็บไซต์ของเรา</p>`);
                break;
            case '/about':
                res.statusCode = 200;
                res.end(`<h1>เกี่ยวกับเรา</h1><p>นี้คือหน้ารายละเอียดของระบบ</p>`);
                break;
            case '/api/users':
                res.setHeader('Content-Type', 'aplication/json');
                res.statusCode = 200;
                const users = [
                    { id: 1, name: 'Somchai' },
                    { id: 2, name: 'Somsri' },
                ];
                res.end(JSON.stringify(users));
                break;
            default:
                res.statusCode = 404;
                res.end(`<h1>404</h1><p>ขออภัย ไม่พบหน้านี้ที่คุณต้องการ</p>`);
                break;
        }
    } else {
        res.statusCode = 405;
        res.end(`Method Not Allowed`);
    }
});

server.listen(PORT, hostname, () => {
    console.log(`Server running at: http://localhost:${PORT}`);
});
