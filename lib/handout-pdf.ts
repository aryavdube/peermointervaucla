import { readFile } from "node:fs/promises";
import { join } from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { Handout, HandoutSection } from "./types";

/**
 * Draws the two-page Veteran handout. The layout follows the supplied Module 4
 * handout: navy band, soft panels, numbered steps, then a practice plan page.
 * It receives handout text only, so coach guidance cannot end up in the file.
 */
export type HandoutPdfInput = {
  handout: Handout;
  /** For example "Stress Management / Breathing & Grounding". */
  context: string;
  practiceColumns: string[];
  image?: Uint8Array;
};

const pageWidth = 612;
const pageHeight = 792;
const margin = 42;
const contentWidth = pageWidth - margin * 2;
const bandHeight = 104;
const footerTop = 54;
const textSize = 13;
const textLine = textSize * 1.4;

const navy = rgb(0.086, 0.208, 0.29);
const teal = rgb(0.06, 0.42, 0.44);
const paleTeal = rgb(0.71, 0.87, 0.86);
const mint = rgb(0.918, 0.961, 0.953);
const mist = rgb(0.953, 0.965, 0.973);
const rule = rgb(0.76, 0.83, 0.84);
const body = rgb(0.13, 0.22, 0.28);
const muted = rgb(0.31, 0.4, 0.45);
const white = rgb(1, 1, 1);

type Fonts = { regular: PDFFont; bold: PDFFont };

const fontFolder = join(process.cwd(), "assets", "fonts");

async function loadFonts(pdf: PDFDocument): Promise<Fonts> {
  pdf.registerFontkit(fontkit);
  const [regular, bold] = await Promise.all([
    readFile(join(fontFolder, "AtkinsonHyperlegibleNext-Regular.ttf")),
    readFile(join(fontFolder, "AtkinsonHyperlegibleNext-Bold.ttf")),
  ]);
  return {
    regular: await pdf.embedFont(regular, { subset: true }),
    bold: await pdf.embedFont(bold, { subset: true }),
  };
}

/** The font covers Latin text. Anything else becomes "?" so the file still opens. */
function printable(text: string, font: PDFFont) {
  const available = new Set(font.getCharacterSet());
  return Array.from(text.replace(/\s+/g, " "))
    .map((character) =>
      available.has(character.codePointAt(0)!) ? character : "?",
    )
    .join("");
}

function wrap(text: string, font: PDFFont, size: number, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of printable(text, font).split(" ")) {
    const longer = line ? `${line} ${word}` : word;
    if (line && font.widthOfTextAtSize(longer, size) > width) {
      lines.push(line);
      line = word;
    } else {
      line = longer;
    }
  }
  if (line) lines.push(line);
  return lines;
}

class HandoutPages {
  page!: PDFPage;
  /** Distance from the bottom of the page to the next free line. */
  y = 0;
  private bandTitle = "";
  private bandSubtitle = "";

  constructor(
    private pdf: PDFDocument,
    private fonts: Fonts,
  ) {}

  startPage(title: string, subtitle: string) {
    this.bandTitle = title;
    this.bandSubtitle = subtitle;
    this.addPage();
  }

  private addPage() {
    const { bold, regular } = this.fonts;
    this.page = this.pdf.addPage([pageWidth, pageHeight]);
    const bandBottom = pageHeight - bandHeight;
    this.page.drawRectangle({
      x: 0,
      y: bandBottom,
      width: pageWidth,
      height: bandHeight,
      color: navy,
    });
    this.page.drawText("VETERAN WELLNESS  /  PEER COACHING", {
      x: margin,
      y: pageHeight - 34,
      size: 9.5,
      font: bold,
      color: paleTeal,
    });
    let titleSize = 24;
    const title = printable(this.bandTitle, bold);
    while (bold.widthOfTextAtSize(title, titleSize) > contentWidth) {
      titleSize -= 1;
    }
    this.page.drawText(title, {
      x: margin,
      y: pageHeight - 64,
      size: titleSize,
      font: bold,
      color: white,
    });
    this.page.drawText(printable(this.bandSubtitle, regular), {
      x: margin,
      y: pageHeight - 86,
      size: 10.5,
      font: regular,
      color: rgb(0.85, 0.92, 0.93),
    });
    this.y = bandBottom - 26;
  }

  /** Starts a new page with the same heading when a block does not fit. */
  reserve(height: number) {
    if (this.y - height < footerTop + 14) this.addPage();
  }

  space(height: number) {
    this.y -= height;
  }

  text(
    value: string,
    options: {
      size?: number;
      bold?: boolean;
      color?: ReturnType<typeof rgb>;
      x?: number;
      width?: number;
    } = {},
  ) {
    const { size = textSize, color = body, x = margin } = options;
    const width = options.width ?? contentWidth - (x - margin);
    const font = options.bold ? this.fonts.bold : this.fonts.regular;
    const lineHeight = size * 1.42;
    for (const line of wrap(value, font, size, width)) {
      this.reserve(lineHeight);
      this.page.drawText(line, { x, y: this.y - size, size, font, color });
      this.y -= lineHeight;
    }
  }

  /** A soft rounded panel with an optional heading. */
  panel(heading: string, value: string, color = mint) {
    const inset = 18;
    const size = textSize;
    const lines = wrap(
      value,
      this.fonts.regular,
      size,
      contentWidth - inset * 2,
    );
    const headingHeight = heading ? 20 : 0;
    const height = inset * 2 - 6 + headingHeight + lines.length * textLine;
    this.reserve(height);
    this.box(margin, this.y - height, contentWidth, height, 8, color);
    this.y -= inset - 3;
    if (heading) {
      this.page.drawText(printable(heading, this.fonts.bold), {
        x: margin + inset,
        y: this.y - 12,
        size: 12,
        font: this.fonts.bold,
        color: teal,
      });
      this.y -= headingHeight;
    }
    for (const line of lines) {
      this.page.drawText(line, {
        x: margin + inset,
        y: this.y - size,
        size,
        font: this.fonts.regular,
        color: body,
      });
      this.y -= textLine;
    }
    this.y -= inset - 3;
  }

  box(
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    color: ReturnType<typeof rgb>,
  ) {
    const right = width - radius;
    const bottom = height - radius;
    const path = `M ${radius} 0 H ${right} Q ${width} 0 ${width} ${radius} V ${bottom} Q ${width} ${height} ${right} ${height} H ${radius} Q 0 ${height} 0 ${bottom} V ${radius} Q 0 0 ${radius} 0 Z`;
    this.page.drawSvgPath(path, { x, y: y + height, color });
  }

  /** Numbered when the order matters, otherwise marked with a dot. */
  list(items: string[], numbered: boolean) {
    const textX = margin + 24;
    items.forEach((item, index) => {
      const lines = wrap(item, this.fonts.regular, textSize, contentWidth - 24);
      this.reserve(lines.length * textLine + 5);
      if (numbered) {
        this.page.drawText(`${index + 1}.`, {
          x: margin + 4,
          y: this.y - textSize,
          size: textSize,
          font: this.fonts.bold,
          color: teal,
        });
      } else {
        this.page.drawCircle({
          x: margin + 9,
          y: this.y - textSize * 0.68,
          size: 2.6,
          color: teal,
        });
      }
      for (const line of lines) {
        this.page.drawText(line, {
          x: textX,
          y: this.y - textSize,
          size: textSize,
          font: this.fonts.regular,
          color: body,
        });
        this.y -= textLine;
      }
      this.y -= 5;
    });
  }

  /** Prompts with a line to write on, beside short ones and below long ones. */
  blanks(items: string[]) {
    const lineX = margin + 250;
    for (const item of items) {
      const width = this.fonts.regular.widthOfTextAtSize(
        printable(item, this.fonts.regular),
        textSize,
      );
      const fitsBeside = width < lineX - margin - 12;
      this.reserve(fitsBeside ? 32 : 58);
      this.text(item);
      if (!fitsBeside) this.y -= 20;
      this.page.drawLine({
        start: { x: fitsBeside ? lineX : margin, y: this.y + 2 },
        end: { x: pageWidth - margin, y: this.y + 2 },
        thickness: 0.9,
        color: rule,
      });
      this.y -= 11;
    }
  }

  senses(columns: string[], examples: string[]) {
    const gap = 14;
    const height = 92;
    const width = (contentWidth - gap * 2) / 3;
    this.reserve(height);
    columns.slice(0, 3).forEach((sense, index) => {
      const x = margin + index * (width + gap);
      this.box(x, this.y - height, width, height, 8, mint);
      this.page.drawText(String(3 - index), {
        x: x + 16,
        y: this.y - 46,
        size: 36,
        font: this.fonts.bold,
        color: teal,
      });
      this.page.drawText(printable(sense, this.fonts.bold), {
        x: x + 48,
        y: this.y - 41,
        size: 15,
        font: this.fonts.bold,
        color: navy,
      });
      this.page.drawText(printable(examples[index] ?? "", this.fonts.regular), {
        x: x + 16,
        y: this.y - 72,
        size: 11,
        font: this.fonts.regular,
        color: muted,
      });
    });
    this.y -= height;
  }

  writingLines(count: number) {
    for (let line = 0; line < count; line++) {
      this.reserve(27);
      this.y -= 27;
      this.page.drawLine({
        start: { x: margin, y: this.y },
        end: { x: pageWidth - margin, y: this.y },
        thickness: 0.9,
        color: rule,
      });
    }
  }

  checkboxes(items: string[]) {
    const columnWidth = contentWidth / 2;
    for (let row = 0; row < items.length; row += 2) {
      const cells = items
        .slice(row, row + 2)
        .map((item) => wrap(item, this.fonts.regular, 12, columnWidth - 40));
      const height = Math.max(...cells.map((lines) => lines.length)) * 17 + 9;
      this.reserve(height);
      cells.forEach((lines, column) => {
        const x = margin + column * columnWidth;
        this.page.drawRectangle({
          x: x + 1,
          y: this.y - 14,
          width: 14,
          height: 14,
          borderColor: teal,
          borderWidth: 1.2,
        });
        lines.forEach((line, index) => {
          this.page.drawText(line, {
            x: x + 25,
            y: this.y - 11.5 - index * 17,
            size: 12,
            font: this.fonts.regular,
            color: body,
          });
        });
      });
      this.y -= height;
    }
  }
}

function drawSection(
  pages: HandoutPages,
  section: HandoutSection,
  columns: string[],
) {
  // Keep a heading together with the start of its content.
  pages.reserve(90);
  if (section.label) {
    pages.text(section.label, { size: 11, bold: true, color: teal });
  }
  pages.text(section.heading, { size: 17, bold: true, color: navy });
  pages.space(4);
  if (section.layout === "senses") {
    pages.senses(columns, section.steps);
    pages.space(10);
    if (section.text) pages.text(section.text);
  } else {
    if (section.text) {
      pages.text(section.text);
      pages.space(5);
    }
    if (section.layout === "blanks") pages.blanks(section.steps);
    else pages.list(section.steps, section.layout === "steps");
  }
  if (section.tip) {
    pages.space(5);
    pages.panel("", section.tip, mist);
  }
  pages.space(15);
}

function drawFooters(pdf: PDFDocument, fonts: Fonts) {
  const pages = pdf.getPages();
  pages.forEach((page, index) => {
    page.drawLine({
      start: { x: margin, y: footerTop },
      end: { x: pageWidth - margin, y: footerTop },
      thickness: 0.7,
      color: rule,
    });
    page.drawText("Proposed curriculum. For stakeholder review.", {
      x: margin,
      y: footerTop - 18,
      size: 9,
      font: fonts.bold,
      color: muted,
    });
    const label = `Veteran handout  ${index + 1} of ${pages.length}`;
    page.drawText(label, {
      x: pageWidth - margin - fonts.regular.widthOfTextAtSize(label, 9),
      y: footerTop - 18,
      size: 9,
      font: fonts.regular,
      color: muted,
    });
  });
}

export async function createHandoutPdf(input: HandoutPdfInput) {
  const { handout, context, practiceColumns, image } = input;
  const pdf = await PDFDocument.create();
  const fonts = await loadFonts(pdf);
  pdf.setTitle(handout.title, { showInWindowTitleBar: true });
  pdf.setSubject(
    "Veteran handout. Proposed curriculum for stakeholder review.",
  );
  pdf.setLanguage("en-US");
  const pages = new HandoutPages(pdf, fonts);

  pages.startPage(handout.title, `${context}  /  Take-home guide`);
  pages.panel(handout.openingHeading, handout.opening);
  pages.space(18);
  for (const section of handout.sections) {
    drawSection(pages, section, practiceColumns);
  }
  if (image) {
    const picture = await pdf.embedJpg(image);
    const size = picture.scaleToFit(contentWidth, 230);
    pages.reserve(size.height);
    pages.page.drawImage(picture, {
      x: margin,
      y: pages.y - size.height,
      ...size,
    });
    pages.space(size.height + 14);
  }

  pages.startPage(handout.planTitle, handout.planIntro);
  if (handout.choices.length) {
    pages.text(handout.choicesHeading, { size: 13.5, bold: true, color: navy });
    pages.space(6);
    pages.checkboxes(handout.choices);
    pages.space(10);
  }
  for (const question of handout.questions) {
    pages.reserve(80);
    pages.text(question, { size: 13.5, bold: true, color: navy });
    pages.writingLines(2);
    pages.space(17);
  }
  if (handout.reminder) {
    pages.space(2);
    pages.panel("A helpful reminder", handout.reminder);
    pages.space(16);
  }
  pages.reserve(50);
  pages.text("One thing I want to remember", {
    size: 13.5,
    bold: true,
    color: navy,
  });
  pages.writingLines(1);

  drawFooters(pdf, fonts);
  return pdf.save();
}
