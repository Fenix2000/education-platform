import json
from http.server import HTTPServer, BaseHTTPRequestHandler

subjects = [
    {'title': 'Физика', 'description': 'Материалы по физике'},
    {'title': 'Математика', 'description': 'Материалы по математике'},
    {'title': 'Информатика', 'description': 'Материалы по информатике'},
]


class SimpleHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write('Главная страница Education Platform'.encode('utf-8'))

        elif self.path == '/subjects':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps(subjects, ensure_ascii=False).encode('utf-8'))

        else:
            self.send_response(404)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write('404 - Страница не найдена'.encode('utf-8'))


server = HTTPServer(('localhost', 8000), SimpleHandler)
print('Сервер запущен: http://localhost:8000')
server.serve_forever()