from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial


HOST = "127.0.0.1"
PORT = 8080

handler = partial(SimpleHTTPRequestHandler, directory="frontend")

server = ThreadingHTTPServer((HOST, PORT), handler)

print(f"Server running at http://{HOST}:{PORT}")

server.serve_forever()