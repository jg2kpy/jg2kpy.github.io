"""Generate a compact, text-selectable PDF from the built HTML résumé.

Run npm run build, then python -m pip install reportlab lxml,
then python scripts/generate_cv.py. Rebuild the site to copy the PDF.
"""
from pathlib import Path
from xml.sax.saxutils import escape
from lxml import html
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether

root = Path(__file__).resolve().parents[1]
main = html.fromstring((root / 'dist/cv/index.html').read_text()).xpath('//main')[0]
output = root / 'public/Junior_Gutierrez_CV.pdf'
navy = HexColor('#1A3C6E')
styles = {
    'h1': ParagraphStyle('Title', fontName='Helvetica-Bold', fontSize=16.5, leading=19, alignment=TA_CENTER, textColor=navy, spaceAfter=3),
    'role': ParagraphStyle('Role', fontName='Helvetica', fontSize=10, leading=12, alignment=TA_CENTER, spaceAfter=3),
    'meta': ParagraphStyle('Meta', fontSize=8, leading=10, alignment=TA_CENTER, spaceAfter=6),
    'h2': ParagraphStyle('Heading', fontName='Helvetica-Bold', fontSize=11, leading=13, textColor=navy, spaceBefore=6, spaceAfter=2, keepWithNext=True),
    'h3': ParagraphStyle('Subheading', fontName='Helvetica-Bold', fontSize=9.2, leading=11, spaceBefore=3, keepWithNext=True),
    'body': ParagraphStyle('Body', fontName='Helvetica', fontSize=9, leading=11, spaceAfter=2),
    'bullet': ParagraphStyle('Bullet', fontName='Helvetica', fontSize=9, leading=11, leftIndent=10, firstLineIndent=-7),
}
def text(node):
    return escape(' '.join(node.text_content().split()).replace('↗','').replace('—','–'))
def rich(node):
    result = escape(node.text or '')
    for child in node:
        inner = rich(child)
        if child.tag == 'a':
            inner = f'<link href="{escape(child.get("href", ""))}" color="#1A3C6E">{inner}</link>'
        elif child.tag == 'strong':
            inner = '<b>' + inner + '</b>'
        result += inner + escape(child.tail or '')
    return result.strip()
def paragraph(node, style='body'):
    # Preserve links and emphasis without retaining UI markup.
    if node.tag == 'a':
        return Paragraph(f'<link href="{escape(node.get("href", ""))}" color="#1A3C6E">{text(node)}</link>', styles[style])
    return Paragraph(rich(node), styles[style])
story=[]
for node in main:
    name=node.tag
    if name == 'h1': story.append(paragraph(node,'h1'))
    elif name == 'h2': story.append(paragraph(node,'h2'))
    elif name == 'div' and 'cv-meta' in node.get('class',[]):
        segments=[]
        for item in node.xpath('./span | ./a'):
            s=text(item)
            if item.tag=='a': s=f'<link href="{escape(item.get("href",""))}" color="#1A3C6E">{s}</link>'
            segments.append(s)
        story.append(Paragraph('  |  '.join(segments),styles['meta']))
    elif name == 'p':
        story.append(paragraph(node,'role' if 'hero-role' in node.get('class',[]) else 'body'))
    elif name == 'article':
        for child in node:
            if child.tag=='ul':
                for li in child.findall('li'): story.append(Paragraph('• '+text(li),styles['bullet']))
            elif child.tag in ['h3','p','a']: story.append(paragraph(child,'h3' if child.tag=='h3' else 'body'))
    elif name == 'ul':
        for li in node.findall('li'): story.append(Paragraph('• '+text(li), styles['bullet']))
SimpleDocTemplate(str(output),pagesize=A4,rightMargin=35,leftMargin=35,topMargin=30,bottomMargin=30,
    title='Junior Gutiérrez — Résumé',author='Junior Gutiérrez').build(story)
