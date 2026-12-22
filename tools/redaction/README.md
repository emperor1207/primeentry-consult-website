# Sample preview pipeline (reference scripts)

These are the scripts used to turn the original client documents into the redacted, watermarked, image-only previews in `public/samples/`.
They are provided for transparency and so previews can be regenerated. Paths assume you run them from a working folder containing
`source-folder/` (your original documents), `pdf/` (all documents converted to PDF) and `src/`; adjust paths as needed.

1. `manifest.py` lists the documents, assigns category and document type, and lists documents deliberately excluded.
2. `scan.py` builds the vocabulary used to tell ordinary words from proper nouns.
3. `engine.py` redacts names (named-entity detection + rare-capitalized-word test + filename-derived names), employers, institutions,
   cities, emails, phone numbers, addresses, receipt and A-numbers, web addresses, and blacks out logos and photos. Redaction is applied to the PDF
   *before* it is rendered, then a watermark is baked into the pixels.
4. `run_batch.py` processes documents; `ocr_batch.py` OCRs the rendered images so they can be checked for leftover identifiers.

Original documents are never copied into the website. Keep them out of Git and out of the deployed `dist/` folder.
