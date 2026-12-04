const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractPdfTextAndLayout(buffer) {
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const pages = [];
  const xPositions = [];
  const fontSizes = [];
  let textItems = 0;
  for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
    const page = await pdf.getPage(pageNo);
    const content = await page.getTextContent();
    const pageItems = content.items.filter(item => typeof item.str === 'string' && item.str.trim());
    textItems += pageItems.length;
    for (const item of pageItems) {
      xPositions.push(Math.round(item.transform?.[4] || 0));
      fontSizes.push(Math.round(Math.abs(item.transform?.[3] || 0) * 10) / 10);
    }
    pages.push(pageItems.map(item => item.str).join(' '));
  }
  const distinctX = [...new Set(xPositions.filter(x => x > 0))];
  const bins = new Map();
  for (const x of distinctX) { const bucket = Math.round(x / 35); bins.set(bucket, (bins.get(bucket) || 0) + 1); }
  const denseColumns = [...bins.values()].filter(count => count >= 4).length;
  const likelyMultiColumn = denseColumns >= 2;
  const avgFontSize = fontSizes.length ? fontSizes.reduce((a,b)=>a+b,0)/fontSizes.length : 0;
  const text = pages.join('\n').trim();
  return {
    text,
    layout: {
      sourceType: 'pdf', pageCount: pdf.numPages, textItems,
      likelyMultiColumn,
      avgFontSize: Math.round(avgFontSize * 10) / 10,
      selectableText: text.length > 0,
      layoutScore: text.length < 100 ? 0 : (likelyMultiColumn ? 4 : 8) + (pdf.numPages <= 2 ? 2 : 0)
    }
  };
}

async function extractPdfText(buffer) {
  return (await extractPdfTextAndLayout(buffer)).text;
}
module.exports = { extractPdfText, extractPdfTextAndLayout };
