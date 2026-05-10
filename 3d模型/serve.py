import http.server
import socketserver
import os

os.chdir(r'C:\Users\houqi\3d模型')

PORT = 8765
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}")
    httpd.serve_forever()
