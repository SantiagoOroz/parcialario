# Arma app/src/main/assets/parcialario.html: el juego en un solo archivo, listo para el APK.
# Igual que build.py, pero SIN inyectar clave: la clave de Groq la pone la persona
# en la app (boton de IA), y queda guardada solo en su telefono.
# Uso: python preparar-assets.py
import re, pathlib
base = pathlib.Path(__file__).parent.parent
html = (base / 'index.html').read_text(encoding='utf-8-sig')
def inline(m):
    src = (base / m.group(1)).read_text(encoding='utf-8').replace('</script', '<' + chr(92) + '/script')
    return '<script>\n' + src + '\n</script>'
html = re.sub(r'<script src="((?:js|data)/[^"]+)"></script>', inline, html)
# index.html ya es un documento completo (doctype, viewport, head y body): solo se inlinean los scripts
out = html
dest = pathlib.Path(__file__).parent / 'app' / 'src' / 'main' / 'assets' / 'parcialario.html'
dest.write_text(out, encoding='utf-8')
print('OK ->', dest, len(out) // 1024, 'KB')
