const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mammoth = require("mammoth");
const { analyzeResume } = require("./src/analyzer");
const { extractPdfTextAndLayout } = require("./src/pdfExtract");

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.post("/api/analyze", upload.single("file"), async (req, res) => {
  try {
    let resumeText = "";
    let formatSignals = { sourceType: "pasted-or-text", layoutScore: null };
    const jdText = typeof req.body.jdText === "string" ? req.body.jdText : "";
    if (req.file) {
      const ext = req.file.originalname.split(".").pop().toLowerCase();
      if (ext === "pdf") {
        const extracted = await extractPdfTextAndLayout(req.file.buffer);
        resumeText = extracted.text;
        formatSignals = extracted.layout;
      } else if (ext === "docx") {
        const [raw, html] = await Promise.all([
          mammoth.extractRawText({ buffer: req.file.buffer }),
          mammoth.convertToHtml({ buffer: req.file.buffer })
        ]);
        resumeText = raw.value;
        const markup = html.value || "";
        const tables = (markup.match(/<table\b/gi) || []).length;
        const headings = (markup.match(/<h[1-6]\b/gi) || []).length;
        const lists = (markup.match(/<li\b/gi) || []).length;
        const paragraphs = (markup.match(/<p\b/gi) || []).length;
        formatSignals = { sourceType: "docx", tables, headings, lists, paragraphs, layoutScore: Math.max(0, Math.min(10, 5 + Math.min(3, headings) + (lists >= 3 ? 2 : 0) - (tables ? 3 : 0))) };
      } else if (ext === "txt") {
        resumeText = req.file.buffer.toString("utf-8");
        formatSignals = { sourceType: "txt", layoutScore: 5 };
      }
      else return res.status(400).json({ error: "Unsupported file type. Upload PDF, DOCX or TXT." });
    } else if (typeof req.body.resumeText === "string") resumeText = req.body.resumeText;
    if (!resumeText || resumeText.trim().length < 30) {
      return res.status(400).json({ error: "Could not extract enough readable resume text. For scanned PDFs, use the paste-text option." });
    }
    const result = analyzeResume(resumeText, jdText, formatSignals);
    result.extractedText = resumeText;
    result.wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;
    result.formattingAssessment.sourceType = formatSignals.sourceType;
    res.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    res.status(500).json({ error: "Resume analysis failed. Please check the file and try again." });
  }
});
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) return res.status(400).json({ error: `Upload error: ${err.message}` });
  console.error(err);
  return res.status(500).json({ error: "Unexpected server error." });
});
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Resume analyzer API running at http://localhost:${PORT}`));
