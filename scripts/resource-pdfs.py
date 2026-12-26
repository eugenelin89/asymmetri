"""Render the consulting field guides from the web copy. Requires ReportLab."""
import json
from pathlib import Path

from reportlab.lib.colors import HexColor, white
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
GREEN = HexColor("#163d35")
RED = HexColor("#ac3c27")
RULE = HexColor("#c9d1c9")
PALE = HexColor("#edf2eb")
SERIF = "Times-Roman"
SANS = "Helvetica"
BOLD = "Helvetica-Bold"


def render(number, guide):
    output = ROOT / "public/resources" / (guide["slug"] + ".pdf")
    page = Canvas(str(output), pagesize=(612, 792), invariant=True, lang="en-CA")
    page.setTitle(guide["title"])
    page.setAuthor("Asymmetri")

    def text(x, y, value, font=SANS, size=11, colour=GREEN):
        page.setFillColor(colour)
        page.setFont(font, size)
        page.drawString(x, y, value)

    def wrap(x, y, value, width=524, size=11):
        for line in simpleSplit(value, SANS, size, width):
            text(x, y, line, size=size)
            y -= size + 2
        return y

    def field(label, x, y, width, height):
        page.acroForm.textfield(name=label, tooltip=label, x=x, y=y, width=width,
                                height=height, fontSize=10, textColor=GREEN,
                                fillColor=PALE, borderWidth=0, maxlen=90 if width > 200 else 16)

    text(44, 750, "asymmetri.co", BOLD, 16)
    text(453, 752, f"FIELD GUIDE   /   0{number}", BOLD, 10, RED)
    page.setStrokeColor(GREEN)
    page.line(44, 737, 568, 737)
    text(44, 697, guide["title"], SERIF, 27)
    top = wrap(44, 673, guide["description"], size=12) - 14
    sheet = guide["type"] == "worksheet"
    check = guide["type"] == "checklist"
    bottom = 165 if guide["notes"] else 108
    step = (top - bottom) / len(guide["rows"])
    for index, (label, body) in enumerate(guide["rows"]):
        y = top - index * step
        page.setStrokeColor(RULE)
        page.line(44, y, 568, y)
        if check:
            page.acroForm.checkbox(name=label, tooltip=label, x=45, y=y-24,
                                   size=15, borderColor=GREEN, borderWidth=1,
                                   fillColor=white, textColor=GREEN, buttonStyle="check")
        if sheet:
            field(label, 441, y-30, 126, 23)
        if guide["type"] == "report":
            text(44, y-16, f"{index+1:02}", BOLD, 10, RED)
        x = 44 if sheet else 72
        text(x, y-14, label, BOLD, 11)
        end = wrap(x, y-27, body, 390 if sheet else 496, 10.5)
        if end + 11 < y - step:
            raise ValueError(f"Overflow in {label}")
    wrap(44, bottom-13, guide["next"], size=10.5)
    if guide["notes"]:
        text(44, 107, guide["notes"], BOLD, 10, RED)
        field(guide["notes"], 44, 67, 524, 30)
    page.setStrokeColor(GREEN)
    page.line(44, 48, 568, 48)
    text(44, 29, "ASYMMETRI    /    METRO VANCOUVER", BOLD, 9)
    text(356, 29, "asymmetri.co/resources/" + guide["slug"], size=10)
    page.showPage()
    page.save()


if __name__ == "__main__":
    for i, resource in enumerate(json.loads((ROOT / "content/resources.json").read_text()), 1):
        render(i, resource)
