"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  certificateDateLabel,
  certificateDisplayName,
  certificateScoreLabel,
  readStoredCertificateName,
  readStoredPaperSize,
  storeCertificateName,
  storePaperSize,
  verseAttribution,
  type CertificatePaperSize,
  type CertificateVerse,
} from "../lib/study-certificate";
import styles from "./StudyCertificate.module.css";

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

async function drawCertificate({
  name,
  lessonTitle,
  scoreLabel,
  dateLabel,
  verse,
}: {
  name: string;
  lessonTitle: string;
  scoreLabel: string;
  dateLabel: string;
  verse?: CertificateVerse;
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 1000;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable");
  context.fillStyle = "#111111";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#d8b85d";
  context.lineWidth = 10;
  context.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
  const logo = new Image();
  logo.src = "/ministry-media/ministry-mark-144.png";
  await logo.decode();
  context.drawImage(logo, 630, 70, 140, 140);
  context.fillStyle = "#f2eee4";
  context.textAlign = "center";
  context.font = "600 28px Georgia, serif";
  context.fillText("Voice of Jesus Ministry", 700, 250);
  context.fillStyle = "#d8b85d";
  context.font = "700 54px Georgia, serif";
  context.fillText("Certificate of Completion", 700, 330);
  context.fillStyle = "#c6c0b2";
  context.font = "24px Arial, sans-serif";
  context.fillText("Personal study certificate", 700, 380);
  context.fillStyle = "#f2eee4";
  context.font = "600 42px Georgia, serif";
  context.fillText(name, 700, 470);
  context.font = "28px Georgia, serif";
  wrapText(context, lessonTitle, 700, 530, 1100, 36);
  context.fillText(`Score: ${scoreLabel}`, 700, 600);
  context.fillText(dateLabel, 700, 650);
  if (verse) {
    context.fillStyle = "#d8b85d";
    context.font = "italic 26px Georgia, serif";
    wrapText(context, `“${verse.text}”`, 700, 730, 1100, 36);
    context.font = "22px Arial, sans-serif";
    context.fillText(verseAttribution(verse), 700, 860);
  }
  return canvas;
}

function wrapText(context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(" ");
  let line = "";
  let top = y;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > maxWidth) {
      context.fillText(line, x, top);
      line = word;
      top += lineHeight;
    } else {
      line = next;
    }
  }
  if (line) context.fillText(line, x, top);
}

function canvasToPdf(canvas: HTMLCanvasElement) {
  const jpeg = canvas.toDataURL("image/jpeg", 0.92);
  const binary = atob(jpeg.split(",")[1] ?? "");
  const imageBytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (part: string | Uint8Array) => {
    const bytes = typeof part === "string" ? encoder.encode(part) : part;
    chunks.push(bytes);
    length += bytes.length;
  };
  const mark = () => offsets.push(length);
  push("%PDF-1.4\n");
  mark();
  push("1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n");
  mark();
  push("2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n");
  mark();
  push("3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Contents 4 0 R /Resources << /XObject << /Im0 5 0 R >> >> >> endobj\n");
  const content = "q 792 0 0 612 0 0 cm /Im0 Do Q";
  mark();
  push(`4 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj\n`);
  mark();
  push(`5 0 obj << /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >> stream\n`);
  push(imageBytes);
  push("\nendstream endobj\n");
  const xref = length;
  push(`xref\n0 6\n0000000000 65535 f \n${offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("")}`);
  push(`trailer << /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  const pdf = new Uint8Array(length);
  let cursor = 0;
  for (const chunk of chunks) {
    pdf.set(chunk, cursor);
    cursor += chunk.length;
  }
  return new Blob([pdf], { type: "application/pdf" });
}

export default function StudyCertificate({
  lessonTitle,
  fileStem,
  score,
  total,
  verse,
  completedOn,
}: {
  lessonTitle: string;
  fileStem: string;
  score: number;
  total: number;
  verse?: CertificateVerse;
  completedOn?: Date;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [paper, setPaper] = useState<CertificatePaperSize>("letter");
  const [ready, setReady] = useState(false);
  const certificate = useRef<HTMLElement>(null);
  const headingId = useId();
  const nameId = useId();
  const paperId = useId();
  const displayName = certificateDisplayName(name);
  const scoreLabel = certificateScoreLabel(score, total);
  const dateLabel = certificateDateLabel(completedOn);

  useEffect(() => {
    setName(readStoredCertificateName(window.localStorage));
    setPaper(readStoredPaperSize(window.localStorage));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    storeCertificateName(window.localStorage, name);
  }, [name, ready]);

  useEffect(() => {
    if (!ready) return;
    storePaperSize(window.localStorage, paper);
  }, [paper, ready]);

  async function download(kind: "png" | "pdf") {
    const canvas = await drawCertificate({
      name: displayName,
      lessonTitle,
      scoreLabel,
      dateLabel,
      verse,
    });
    if (kind === "png") {
      canvas.toBlob((blob) => {
        if (blob) downloadBlob(blob, `${fileStem}.png`);
      }, "image/png");
      return;
    }
    downloadBlob(canvasToPdf(canvas), `${fileStem}.pdf`);
  }

  function printCertificate() {
    document.body.classList.add("printing-certificate");
    document.body.dataset.certificatePaper = paper;
    window.print();
    document.body.classList.remove("printing-certificate");
    delete document.body.dataset.certificatePaper;
  }

  return (
    <section className={styles.wrap} aria-labelledby={headingId}>
      <h3 id={headingId}>Certificate</h3>
      <p className={styles.privacy}>Your name stays on this device and is never sent to a server.</p>
      {!open ? (
        <button type="button" className="button" onClick={() => setOpen(true)}>Get your certificate</button>
      ) : (
        <>
          <label className={styles.nameField} htmlFor={nameId}>
            Name on the certificate
            <input
              id={nameId}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Faithful Student"
              autoComplete="name"
            />
          </label>
          <fieldset className={styles.paperField}>
            <legend>Print paper size</legend>
            <label>
              <input
                type="radio"
                name={paperId}
                checked={paper === "letter"}
                onChange={() => setPaper("letter")}
              />
              Letter
            </label>
            <label>
              <input
                type="radio"
                name={paperId}
                checked={paper === "a4"}
                onChange={() => setPaper("a4")}
              />
              A4
            </label>
          </fieldset>
          <article
            ref={certificate}
            className={`${styles.certificate} ${paper === "a4" ? styles.a4 : styles.letter}`}
            aria-label="Certificate of completion"
          >
            <img src="/ministry-media/ministry-mark-144.png" width={72} height={72} alt="Voice of Jesus Ministry mark" />
            <p className={styles.ministry}>Voice of Jesus Ministry</p>
            <h4>Certificate of Completion</h4>
            <p>Personal study certificate</p>
            <p className={styles.learner}>{displayName}</p>
            <p>{lessonTitle}</p>
            <p>Score: {scoreLabel}</p>
            <p>{dateLabel}</p>
            {verse ? (
              <blockquote>
                “{verse.text}”
                <footer>{verseAttribution(verse)}</footer>
              </blockquote>
            ) : null}
          </article>
          <div className={styles.actions}>
            <button type="button" className="button" onClick={printCertificate}>Print</button>
            <button type="button" className="button secondary" onClick={() => void download("png")}>Download image</button>
            <button type="button" className="button secondary" onClick={() => void download("pdf")}>Download PDF</button>
          </div>
        </>
      )}
    </section>
  );
}
