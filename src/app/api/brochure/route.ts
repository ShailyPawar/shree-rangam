import { NextRequest, NextResponse } from "next/server";

function buildSimplePdf(title: string, rera: string): Uint8Array {
  const safeTitle = title.replace(/[()\\]/g, "");
  const safeRera = rera.replace(/[()\\]/g, "");

  const streamContent = `BT
/F1 20 Tf
50 750 Td
(Shree Rangam Group - Project Brochure) Tj
0 -35 Td
/F1 14 Tf
(Project: ${safeTitle}) Tj
0 -25 Td
/F1 11 Tf
(RERA Registration: ${safeRera}) Tj
0 -25 Td
(Location: [CITY, STATE], India) Tj
0 -35 Td
(This is a placeholder PDF brochure generated for demonstration.) Tj
0 -20 Td
(Replace with your official architectural brochure PDF.) Tj
0 -35 Td
(Disclaimer: Images are for illustration only. Details are subject to change.) Tj
0 -25 Td
(Contact: [PHONE NUMBER] | [EMAIL]) Tj
ET`;

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf-8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf-8"));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf-8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "utf-8");
}

export async function GET(req: NextRequest) {
  const project = req.nextUrl.searchParams.get("project") || "[Project Name]";
  const rera = req.nextUrl.searchParams.get("rera") || "[RERA NUMBER]";
  const pdfBytes = buildSimplePdf(project, rera);

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Shree-Rangam-Brochure.pdf"`,
    },
  });
}
