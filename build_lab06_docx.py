# -*- coding: utf-8 -*-
"""
Enhanced Word Builder Utilities for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-06.docx
Reuses base styling primitives from build_lab05_docx and adds:
- Dynamic page numbering (Trang X / Y) in footer
- Method-oriented C# syntax highlighting (static, enum, return, Math, Random)
- Clean Sample Output / Console terminal box helper
- Cross-page table header repetition (<w:tblHeader/>) and row keep-together (<w:cantSplit/>)
"""

import os

from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

from build_lab05_docx import (
    set_cell_background,
    set_cell_margins,
    set_table_borders,
    format_run,
    add_p,
    add_heading_1,
    add_heading_2,
    add_heading_3,
    add_callout as _base_add_callout,
    add_table_custom as _base_add_table_custom,
)


def _set_row_cant_split(row):
    """Prevent a table row from splitting across a page boundary."""
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:cantSplit")) is None:
        trPr.append(OxmlElement("w:cantSplit"))


def _set_row_header(row):
    """Repeat a table header row automatically if the table spans pages."""
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:tblHeader")) is None:
        trPr.append(OxmlElement("w:tblHeader"))


def _append_field(paragraph, field_name):
    """Append an OOXML dynamic field (e.g. PAGE or NUMPAGES) to a paragraph."""
    run = paragraph.add_run()
    format_run(run, "Segoe UI", 8.5, color_rgb=(148, 163, 184))
    fld_begin = parse_xml(r'<w:fldChar %s w:fldCharType="begin"/>' % nsdecls("w"))
    instr = parse_xml(r'<w:instrText %s xml:space="preserve"> %s </w:instrText>' % (nsdecls("w"), field_name))
    fld_sep = parse_xml(r'<w:fldChar %s w:fldCharType="separate"/>' % nsdecls("w"))
    fld_end = parse_xml(r'<w:fldChar %s w:fldCharType="end"/>' % nsdecls("w"))
    run._r.append(fld_begin)
    run._r.append(instr)
    run._r.append(fld_sep)
    run._r.append(fld_end)


def configure_header_footer(section, header_title, footer_left):
    """Configure clean right-aligned header and footer with dynamic page numbers."""
    header = section.header
    hp = header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hrun = hp.add_run(header_title)
    format_run(hrun, "Segoe UI", 8.5, color_rgb=(148, 163, 184))

    footer = section.footer
    fp0 = footer.paragraphs[0]
    # Use a 2-column borderless footer table so left/right alignment never depends on built-in tab stops
    ftbl = footer.add_table(rows=1, cols=2, width=Inches(7.0))
    fp0._element.getparent().remove(fp0._element)
    ftbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    ftbl.autofit = False
    set_table_borders(ftbl, color="FFFFFF", sz="0", val="none")

    c_left, c_right = ftbl.rows[0].cells
    c_left.width = Inches(5.0)
    c_right.width = Inches(2.0)

    lp = c_left.paragraphs[0]
    lp.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r_left = lp.add_run(footer_left)
    format_run(r_left, "Segoe UI", 8.5, color_rgb=(148, 163, 184))

    rp = c_right.paragraphs[0]
    rp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r_pg = rp.add_run("Trang ")
    format_run(r_pg, "Segoe UI", 8.5, color_rgb=(148, 163, 184))
    _append_field(rp, "PAGE")
    r_mid = rp.add_run(" / ")
    format_run(r_mid, "Segoe UI", 8.5, color_rgb=(148, 163, 184))
    _append_field(rp, "NUMPAGES")


def add_callout(doc, text, title="LƯU Ý CỐT LÕI TỪ GIẢNG VIÊN", callout_type="info"):
    """Wrap base callout and enforce cantSplit so callout boxes stay together."""
    _base_add_callout(doc, text, title=title, callout_type=callout_type)
    last_tbl = doc.tables[-1]
    for row in last_tbl.rows:
        _set_row_cant_split(row)


def add_table_custom(doc, headers, rows_data, col_widths=None):
    """Wrap base table to repeat header rows and prevent split rows across pages."""
    _base_add_table_custom(doc, headers, rows_data, col_widths=col_widths)
    last_tbl = doc.tables[-1]
    if last_tbl.rows:
        _set_row_header(last_tbl.rows[0])
        for row in last_tbl.rows:
            _set_row_cant_split(row)


def add_code_block(doc, code_str, title=None):
    """Render a bordered C# code block tailored for Buổi 06 modular functions."""
    if title:
        tp = doc.add_paragraph()
        tp.paragraph_format.space_before = Pt(6)
        tp.paragraph_format.space_after = Pt(2)
        tp.paragraph_format.keep_with_next = True
        r = tp.add_run(f"💻 Mã nguồn C# minh họa: {title}")
        format_run(r, "Segoe UI", 9.2, bold=True, color_rgb=(15, 23, 42))

    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False

    cell = tbl.cell(0, 0)
    cell.width = Inches(7.0)
    set_cell_background(cell, "F8FAFC")
    set_cell_margins(cell, top=95, bottom=95, left=145, right=145)

    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="2563EB"/>'
        f'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>'
        f'<w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>'
        f'</w:tcBorders>'
    )
    tcPr.append(borders)

    lines = code_str.strip().split("\n")
    # Keep short code snippets intact on one page; allow >24-line programs to flow across pages.
    if len(lines) <= 24:
        _set_row_cant_split(tbl.rows[0])

    for i, line in enumerate(lines):
        p = cell.paragraphs[0] if i == 0 else cell.add_paragraph()
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.12

        stripped = line.strip()
        color = (15, 23, 42)
        italic = False
        bold = False

        if stripped.startswith("//") or stripped.startswith("/*") or stripped.startswith("*"):
            color = (100, 116, 139)
            italic = True
        elif stripped.startswith(("using ", "namespace ", "class ", "enum ", "private static ", "public static ", "static ")):
            color = (126, 34, 206)  # C# Purple for declarations & methods
            bold = True
        elif "checked" in stripped or "try" == stripped or stripped.startswith("catch") or stripped.startswith("throw "):
            color = (220, 38, 38)
            bold = True
        elif stripped.startswith("return ") or stripped == "return;":
            color = (180, 83, 9)  # Amber-brown for return control flow
            bold = True
        elif "Console." in line:
            color = (37, 99, 235)
        elif "Math." in line or "Random" in line:
            color = (13, 148, 136)  # Teal for FCL Math/Random

        r = p.add_run(line)
        format_run(r, "Consolas", 8.6, bold=bold, italic=italic, color_rgb=color)

    post_p = doc.add_paragraph()
    post_p.paragraph_format.space_before = Pt(0)
    post_p.paragraph_format.space_after = Pt(3)


def add_output_block(doc, output_str, title="Kết quả chạy mẫu (Console Output)"):
    """Render a dark terminal output preview box below worked examples."""
    tp = doc.add_paragraph()
    tp.paragraph_format.space_before = Pt(3)
    tp.paragraph_format.space_after = Pt(2)
    tp.paragraph_format.keep_with_next = True
    r = tp.add_run(f"🖥️ {title}")
    format_run(r, "Segoe UI", 9.0, bold=True, color_rgb=(30, 58, 138))

    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    _set_row_cant_split(tbl.rows[0])

    cell = tbl.cell(0, 0)
    cell.width = Inches(7.0)
    set_cell_background(cell, "0F172A")
    set_cell_margins(cell, top=80, bottom=80, left=140, right=140)

    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="4" w:space="0" w:color="334155"/>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="10B981"/>'
        f'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="334155"/>'
        f'<w:right w:val="single" w:sz="4" w:space="0" w:color="334155"/>'
        f'</w:tcBorders>'
    )
    tcPr.append(borders)

    lines = output_str.strip("\n").split("\n")
    for i, line in enumerate(lines):
        p = cell.paragraphs[0] if i == 0 else cell.add_paragraph()
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.12
        r = p.add_run(line)
        format_run(r, "Consolas", 8.5, color_rgb=(226, 232, 240))

    post_p = doc.add_paragraph()
    post_p.paragraph_format.space_before = Pt(0)
    post_p.paragraph_format.space_after = Pt(4)


def convert_docx_to_pdf(docx_path, pdf_path=None):
    """Export a .docx file to PDF using Microsoft Word COM (Windows)."""
    abs_docx = os.path.abspath(docx_path)
    abs_pdf = os.path.abspath(pdf_path) if pdf_path else os.path.splitext(abs_docx)[0] + ".pdf"
    if not os.path.exists(abs_docx):
        raise FileNotFoundError(abs_docx)

    import win32com.client

    word = win32com.client.Dispatch("Word.Application")
    word.Visible = False
    word.DisplayAlerts = 0
    doc = None
    try:
        doc = word.Documents.Open(abs_docx, ReadOnly=True)
        # Update all fields across body and header/footer story ranges before exporting PDF
        for sr in doc.StoryRanges:
            sr.Fields.Update()
        # 17 = wdFormatPDF
        doc.SaveAs(abs_pdf, FileFormat=17)
        print(f"Successfully exported PDF via Word COM:\n{abs_pdf}")
        return abs_pdf
    finally:
        if doc is not None:
            doc.Close(False)
        word.Quit()
