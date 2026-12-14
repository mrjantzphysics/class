"""Join the old per-section Unit 2 workbook PDFs into one PDF per merged section (Riley 12-14: four sections).
Run from the repo root: python3 tools/join_unit2_workbooks.py"""
from pypdf import PdfWriter

GROUPS = {
    "honors": [("2.1", "Vectors", ["2.1", "2.2", "2.3", "2.4"]), ("2.2", "Relative_Velocity", ["2.5", "2.6"]),
               ("2.3", "Horizontal_Launches", ["2.7", "2.8", "2.9"]), ("2.4", "Angled_Launches", ["2.10", "2.11", "2.12"])],
    "general": [("2.1", "Vectors", ["2.1", "2.2", "2.3", "2.4"]), ("2.2", "Relative_Velocity", ["2.5"]),
                ("2.3", "Horizontal_Launches", ["2.6", "2.7", "2.8", "2.9"]), ("2.4", "Angled_Launches", ["2.10", "2.11"])],
}
for cls, groups in GROUPS.items():
    cap = cls.capitalize()
    d = f"files/{cls}/unit2/workbook"
    for sec, name, olds in groups:
        for kind in ("Workbook", "Full_Solutions"):
            w = PdfWriter()
            for o in olds:
                w.append(f"{d}/{cap}_{o}_{kind}.pdf")
            out = f"{d}/{cap}_Unit2_{sec}_{name}_{kind}.pdf"
            with open(out, "wb") as f:
                w.write(f)
            print(out)
