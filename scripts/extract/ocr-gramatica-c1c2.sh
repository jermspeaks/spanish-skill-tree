#!/bin/sh
# OCR the scanned "Gramática de uso del español C1-C2" PDF into
# raws/ocr/c1c2/pg-NNN.txt (one text file per page, 1-based, matching the
# PDF's page order). Skips pages whose .txt already exists, so it is safe to
# re-run / resume.
#
# Requires: poppler (pdftoppm), tesseract with Spanish data:
#   curl -L -o /opt/homebrew/share/tessdata/spa.traineddata \
#     https://github.com/tesseract-ocr/tessdata_fast/raw/main/spa.traineddata
set -e
cd "$(dirname "$0")/../.."

PDF="raws/Gramática de uso del español Teoría y práctica Con solucionario. C1-C2 -- Aragonés Luis, Palencia Ramón.pdf"
OUT=raws/ocr/c1c2

mkdir -p "$OUT"
if [ ! -e "$OUT/.rasterized" ]; then
  echo "rasterizing 255 pages at 200 dpi (one-off, ~2 min)..."
  pdftoppm -r 200 -gray -png "$PDF" "$OUT/pg"
  touch "$OUT/.rasterized"
fi

for f in "$OUT"/pg-*.png; do
  txt="${f%.png}.txt"
  [ -f "$txt" ] || tesseract "$f" "${f%.png}" -l spa --psm 3 2>/dev/null
done
echo "OCR complete: $(ls "$OUT"/pg-*.txt | wc -l | tr -d ' ') pages"
