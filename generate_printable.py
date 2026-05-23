import os
import csv
import math
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white, black

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Bismillah

# Font Registration
FONT_ARABIC_PATH = "/usr/share/fonts/noto/NotoNaskhArabic-Regular.ttf"
if os.path.exists(FONT_ARABIC_PATH):
    pdfmetrics.registerFont(TTFont('NotoArabic', FONT_ARABIC_PATH))
    ARABIC_FONT = "NotoArabic"
else:
    ARABIC_FONT = "Helvetica"

# Configuration
CARD_WIDTH = 63 * mm
CARD_HEIGHT = 88 * mm
MARGIN = 10 * mm
PAGE_WIDTH, PAGE_HEIGHT = A4
COLS = 3
ROWS = 3

# Colors - New Ego-based scheme
COLOR_RED_EXT = HexColor('#DC2626')  # Ego Tinggi Ext
COLOR_RED_INT = HexColor('#991B1B')  # Ego Tinggi Int
COLOR_YELLOW_EXT = HexColor('#F59E0B')  # Ego Sedang Ext
COLOR_YELLOW_INT = HexColor('#B45309')  # Ego Sedang Int
COLOR_GREEN_EXT = HexColor('#10B981')  # Ego Rendah Ext
COLOR_GREEN_INT = HexColor('#065F46')  # Ego Rendah Int

COLOR_PURPLE = HexColor('#7C3AED')  # Situasi
COLOR_BLUE = HexColor('#2563EB')    # Takdir Baik
COLOR_BLACK = HexColor('#111827')   # Takdir Buruk

COLOR_GOLD = HexColor('#D4AF37')
COLOR_WHITE = white
COLOR_BLACK_TEXT = black

# Bakat Configuration
BAKAT_CONFIG = {
    'mempengaruhi': {'color': COLOR_RED_EXT, 'label': 'Mempengaruhi (Ext)'},
    'bekerja_keras': {'color': COLOR_RED_INT, 'label': 'Bekerja Keras (Int)'},
    'bekerjasama': {'color': COLOR_YELLOW_EXT, 'label': 'Bekerja Sama (Ext)'},
    'berpikir': {'color': COLOR_YELLOW_INT, 'label': 'Berpikir (Int)'},
    'melayani': {'color': COLOR_GREEN_EXT, 'label': 'Melayani (Ext)'},
    'berperasaan': {'color': COLOR_GREEN_INT, 'label': 'Berperasaan (Int)'}
}

class Hidup40Printable:
    def __init__(self, output_path="hidup40_printable.pdf"):
        self.c = canvas.Canvas(output_path, pagesize=A4)
        self.current_x = MARGIN
        self.current_y = PAGE_HEIGHT - MARGIN - CARD_HEIGHT
        self.cards_on_page = 0

    def next_card_pos(self):
        if self.cards_on_page >= COLS * ROWS:
            self.c.showPage()
            self.current_x = MARGIN
            self.current_y = PAGE_HEIGHT - MARGIN - CARD_HEIGHT
            self.cards_on_page = 0
        
        x = self.current_x
        y = self.current_y
        
        col = self.cards_on_page % COLS
        row = self.cards_on_page // COLS
        
        self.current_x = MARGIN + (col + 1) * CARD_WIDTH
        if (col + 1) >= COLS:
            self.current_x = MARGIN
            self.current_y -= CARD_HEIGHT
            
        self.cards_on_page += 1
        return x, y

    def draw_card_base(self, x, y, title, color):
        # Sharp border (Brutalist)
        self.c.setStrokeColor(color)
        self.c.setLineWidth(1)
        self.c.rect(x, y, CARD_WIDTH, CARD_HEIGHT)
        
        # Header bar
        self.c.setFillColor(color)
        self.c.rect(x, y + CARD_HEIGHT - 10*mm, CARD_WIDTH, 10*mm, fill=1)
        
        # Title
        self.c.setFillColor(white)
        self.c.setFont("Helvetica-Bold", 10)
        self.c.drawCentredString(x + CARD_WIDTH/2, y + CARD_HEIGHT - 7*mm, title.upper())

    def draw_wrapped_text(self, text, x, y, width, font_size, leading=10, max_lines=4):
        self.c.setFont("Helvetica", font_size)
        words = text.split()
        lines = []
        current_line = []
        
        for word in words:
            test_line = " ".join(current_line + [word])
            if self.c.stringWidth(test_line, "Helvetica", font_size) < width:
                current_line.append(word)
            else:
                lines.append(" ".join(current_line))
                current_line = [word]
                if len(lines) >= max_lines:
                    break
        
        if len(lines) < max_lines and current_line:
            lines.append(" ".join(current_line))
            
        text_object = self.c.beginText(x, y)
        text_object.setLeading(leading)
        for line in lines:
            text_object.textLine(line)
        self.c.drawText(text_object)
        return y - (len(lines) * leading)

    def draw_aktivitas_card(self, data, category_color):
        x, y = self.next_card_pos()
        self.draw_card_base(x, y, data['Nama'], category_color)
        
        # Jenis
        self.c.setFillColor(category_color)
        self.c.setFont("Helvetica-Bold", 7)
        self.c.drawString(x + 5*mm, y + CARD_HEIGHT - 18*mm, data['Jenis'])
        
        # Definisi
        self.c.setFillColor(black)
        self.draw_wrapped_text(data['Definisi'], x + 5*mm, y + CARD_HEIGHT - 28*mm, CARD_WIDTH - 10*mm, 8, max_lines=5)
        
        # Alternatif
        if data.get('Alternatif'):
            self.c.setFillColor(HexColor('#666666'))
            self.c.setFont("Helvetica-Oblique", 6.5)
            self.draw_wrapped_text("Alternatif: " + data['Alternatif'], x + 5*mm, y + 10*mm, CARD_WIDTH - 10*mm, 6.5, leading=8, max_lines=2)

    def draw_fase_card(self, data, phase_name):
        x, y = self.next_card_pos()
        self.draw_card_base(x, y, data['Nama'], COLOR_PURPLE)
        
        # Phase Tag
        self.c.setFillColor(COLOR_PURPLE)
        self.c.setFont("Helvetica-Bold", 7)
        self.c.drawString(x + 5*mm, y + CARD_HEIGHT - 15*mm, f"FASE: {phase_name.upper()}")
        
        # Description
        self.c.setFillColor(black)
        next_y = self.draw_wrapped_text(data['Deskripsi'], x + 5*mm, y + CARD_HEIGHT - 25*mm, CARD_WIDTH - 10*mm, 8, max_lines=6)
        
        # Requirements Table
        self.c.setLineWidth(0.5)
        self.c.setStrokeColor(HexColor('#CCCCCC'))
        reqs = ['Bekerja Keras', 'Mempengaruhi', 'Berpikir', 'Bekerjasama', 'Berperasaan', 'Melayani']
        
        # Auto-adjust Y for requirements if description is long
        curr_y = min(next_y - 2*mm, y + 35*mm) 
        for req in reqs:
            # Match CSV header names to internal keys for coloring
            csv_to_key = {
                'Bekerja Keras': 'bekerja_keras',
                'Mempengaruhi': 'mempengaruhi',
                'Berpikir': 'berpikir',
                'Bekerjasama': 'bekerjasama',
                'Berperasaan': 'berperasaan',
                'Melayani': 'melayani'
            }
            key = csv_to_key.get(req)
            color = BAKAT_CONFIG[key]['color'] if key in BAKAT_CONFIG else black
            
            val = data.get(req, '0')
            if val and val != '0' and val != '':
                self.c.setFillColor(color)
                self.c.setFont("Helvetica-Bold", 7)
                self.c.drawString(x + 5*mm, curr_y, req)
                self.c.drawRightString(x + CARD_WIDTH - 5*mm, curr_y, val)
                self.c.line(x + 5*mm, curr_y - 1, x + CARD_WIDTH - 5*mm, curr_y - 1)
                curr_y -= 4*mm

    def draw_takdir_card(self, data, is_baik):
        x, y = self.next_card_pos()
        color = COLOR_BLUE if is_baik else COLOR_BLACK
        self.draw_card_base(x, y, data['Nama'], color)
        
        # Level
        self.c.setFillColor(color)
        self.c.setFont("Helvetica-Bold", 8)
        self.c.drawString(x + 5*mm, y + CARD_HEIGHT - 15*mm, f"LEVEL {data['Level']}")
        
        # Description
        self.c.setFillColor(black)
        self.draw_wrapped_text(data['Deskripsi'], x + 5*mm, y + CARD_HEIGHT - 25*mm, CARD_WIDTH - 10*mm, 8, max_lines=4)
        
        # Effect Box
        self.c.setFillColor(HexColor('#F5F5F5'))
        self.c.rect(x + 5*mm, y + 5*mm, CARD_WIDTH - 10*mm, 15*mm, fill=1, stroke=0)
        self.c.setFillColor(color)
        self.c.setFont("Helvetica-Bold", 7)
        self.c.drawCentredString(x + CARD_WIDTH/2, y + 14*mm, "EFEK:")
        self.c.setFillColor(black)
        self.c.setFont("Helvetica", 7)
        # Use wrapped text for effect too if needed
        self.draw_wrapped_text(data['Efek'], x + 7*mm, y + 10*mm, CARD_WIDTH - 14*mm, 7, leading=8, max_lines=2)

    def draw_token(self, x, y, label, color, mode="circle"):
        self.c.setStrokeColor(color)
        if mode == "fitrah": # Small full-color square (8mm)
            self.c.setLineWidth(0.5)
            self.c.setFillColor(color)
            self.c.rect(x + 1*mm, y + 1*mm, 8*mm, 8*mm, stroke=1, fill=1)
            is_light = color.red > 0.8 and color.green > 0.6
            self.c.setFillColor(black if is_light else white)
            self.c.setFont("Helvetica-Bold", 4)
            self.c.drawCentredString(x + 5*mm, y + 4*mm, "F")
        elif mode == "karakter": # Square board with big stroke + grid lines
            self.c.setLineWidth(3) 
            self.c.rect(x, y, 20*mm, 20*mm, stroke=1, fill=0)
            self.c.setLineWidth(0.8) 
            self.c.line(x + 10*mm, y, x + 10*mm, y + 20*mm)
            self.c.line(x, y + 10*mm, x + 20*mm, y + 10*mm)
            self.c.setFillColor(color)
            self.c.setFont("Helvetica-Bold", 5)
            # Move label up slightly for better margin from bottom stroke
            self.c.drawCentredString(x + 10*mm, y + 2.5*mm, label.upper())
        elif mode == "circle_filled": # For Sukses/Usaha
            radius = 7.5*mm # 15mm diameter
            self.c.setLineWidth(0.5)
            self.c.setFillColor(color)
            self.c.circle(x + radius, y + radius, radius, stroke=1, fill=1)
            is_light = color.red > 0.8 and color.green > 0.6
            self.c.setFillColor(black if is_light else white)
            self.c.setFont("Helvetica-Bold", 5)
            self.c.drawCentredString(x + radius, y + radius - 1*mm, label.upper())

    def draw_token_sheet(self):
        self.c.showPage()
        self.cards_on_page = 0
        
        # State for dynamic grid
        current_y_top = PAGE_HEIGHT - MARGIN
        x_idx = 0
        y_idx = 0
        
        def place_tokens(label, color, count, mode, cell_size):
            nonlocal x_idx, y_idx, current_y_top
            
            # Reset to start of a fresh row if we change sizes/types
            if x_idx > 0:
                x_idx = 0
                y_idx += 1
            
            max_cols = int((PAGE_WIDTH - 2*MARGIN) / cell_size)
            
            for _ in range(count):
                x = MARGIN + x_idx * cell_size
                y = current_y_top - (y_idx + 1) * cell_size
                
                # Check if we need a new page
                if y < MARGIN:
                    self.c.showPage()
                    current_y_top = PAGE_HEIGHT - MARGIN
                    y_idx = 0
                    x = MARGIN + x_idx * cell_size
                    y = current_y_top - (y_idx + 1) * cell_size

                self.draw_token(x, y, label, color, mode=mode)
                
                x_idx += 1
                if x_idx >= max_cols:
                    x_idx = 0
                    y_idx += 1

        # 1. Draw Karakter Boards
        for key, cfg in BAKAT_CONFIG.items():
            place_tokens("Karakter", cfg['color'], 8, "karakter", 22*mm)
        
        # Add a large bottom margin for the WHOLE Karakter set (breathing room)
        y_idx += 2 

        # 2. Draw Success & Effort Tokens (Small bunch)
        place_tokens("Sukses", COLOR_GREEN_EXT, 12, "circle_filled", 18*mm)
        place_tokens("Usaha", COLOR_RED_EXT, 12, "circle_filled", 18*mm)

        # 3. Draw Small Fitrah Tokens (High density on a new page)
        self.c.showPage()
        current_y_top = PAGE_HEIGHT - MARGIN
        x_idx = 0
        y_idx = 0
        for key, cfg in BAKAT_CONFIG.items():
            place_tokens("Fitrah", cfg['color'], 40, "fitrah", 10*mm)

    def save(self):
        self.draw_token_sheet()
        self.c.save()

def load_csv(path):
    if not os.path.exists(path):
        return []
    with open(path, mode='r', encoding='utf-8') as f:
        return list(csv.DictReader(f))

def main():
    print("Bismillah, generating printable cards...")
    gen = Hidup40Printable("hidup40_cards.pdf")
    
    # 1. Aktivitas
    for file, cfg in BAKAT_CONFIG.items():
        data = load_csv(f"decks/aktivitas/{file}.csv")
        for item in data:
            gen.draw_aktivitas_card(item, cfg['color'])
            
    # 2. Fase
    fase_files = ['thufulah', 'tamyiz', 'murahaqah', 'syabab_awal', 'syabab_menikah', 'syaikh']
    for fase in fase_files:
        data = load_csv(f"decks/fase/{fase}.csv")
        for item in data:
            gen.draw_fase_card(item, fase)
            
    # 3. Takdir
    baik = load_csv("decks/takdir/baik.csv")
    for item in baik:
        gen.draw_takdir_card(item, True)
    buruk = load_csv("decks/takdir/buruk.csv")
    for item in buruk:
        gen.draw_takdir_card(item, False)
        
    gen.save()
    print("Alhamdulillah, cards generated: hidup40_cards.pdf")

if __name__ == "__main__":
    main()
