#!/usr/bin/env python3
"""Text of the first pages of a PDF, as JSON: {"pages": N, "chars": N, "text": "..."}. Used by the usability kit (kit/tasks-path.mjs). Needs pypdf: pip install pypdf"""
import json, re, sys
import pypdf
path, maxpages = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 40
try:
    r = pypdf.PdfReader(path)
    n = len(r.pages)
    text = " ".join((r.pages[i].extract_text() or "") for i in range(min(n, maxpages)))
    text = re.sub(r"\s+", " ", text).strip()
    print(json.dumps({"pages": n, "chars": len(text), "text": text}, ensure_ascii=False))
except Exception as e:  # a damaged or protected file: no text
    print(json.dumps({"pages": 0, "chars": 0, "text": "", "error": str(e)[:120]}, ensure_ascii=False))
