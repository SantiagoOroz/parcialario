# Genera Parcialario.html: un único archivo que se abre con doble clic (todo el código adentro).
# Lo deja en esta carpeta.
# Uso: python build.py   (correrlo de nuevo si cambiás algo en js/ o data/)
import re, pathlib
base = pathlib.Path(__file__).parent
html = (base / 'index.html').read_text(encoding='utf-8-sig')
def inline(m):
    src = (base / m.group(1)).read_text(encoding='utf-8').replace('</script', '<' + chr(92) + '/script')
    return '<script>\n' + src + '\n</script>'
html = re.sub(r'<script src="((?:js|data)/[^"]+)"></script>', inline, html)
# claves: van solo en la copia local de la compu (nunca en la página publicada ni en el APK)
claves = ''
key_file = base / 'clave-ia.txt'
if key_file.exists():
    claves += 'UTN.AI_KEY = ' + repr(key_file.read_text(encoding='utf-8').strip()) + ';\n'
sync_file = base / 'clave-sync.txt'
if sync_file.exists():
    # sincronización automática con el celu (worker parcialario-sync, cuenta personal de Cloudflare)
    claves += 'UTN.SYNC_TOKEN = ' + repr(sync_file.read_text(encoding='utf-8').strip()) + ';\n'
if claves:
    html = html.replace('<script>\n', '<script>\nwindow.UTN = window.UTN || {}; ' + claves, 1)
# index.html ya es un documento completo (doctype, viewport, head y body): solo se inlinean los scripts
out = html
destinos = [base / 'Parcialario.html']
for dest in destinos:
    dest.write_text(out, encoding='utf-8')
    print('OK ->', dest, len(out) // 1024, 'KB')
