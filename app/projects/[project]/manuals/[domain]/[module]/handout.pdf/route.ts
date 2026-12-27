import type { NextRequest } from "next/server";
import { createHandoutPdf } from "@/lib/handout-pdf";
import { moduleCode } from "@/lib/labels";
import { readMedia } from "@/lib/media";
import { findHandout } from "@/lib/modules";
import { authorizeRequest } from "@/lib/request";

type Context = {
  params: Promise<{ project: string; domain: string; module: string }>;
};

/**
 * The Veteran handout as a PDF. An uploaded file is used when an editor has
 * attached one, otherwise the PDF is drawn from the handout text.
 */
export async function GET(request: NextRequest, { params }: Context) {
  const { project, domain, module: code } = await params;
  const access = await authorizeRequest(project, "view");
  if (access instanceof Response) return access;

  const query = request.nextUrl.searchParams;
  const wantsDraft = query.has("draft");
  const lesson = findHandout(access, domain, Number(code), wantsDraft);
  if (!lesson) return new Response("Handout not found.", { status: 404 });

  const { content } = lesson;
  const uploaded = content.media.pdfId
    ? readMedia(access, content.media.pdfId)
    : null;
  const image = content.media.imageId
    ? readMedia(access, content.media.imageId)
    : null;
  const bytes =
    uploaded?.bytes ??
    (await createHandoutPdf({
      handout: content.handout,
      context: `${lesson.domain.name}  /  ${lesson.title}`,
      practiceColumns: content.practice.columns,
      image: image?.bytes,
    }));

  const name = `${lesson.domain.slug}-${moduleCode(lesson.number)}-handout.pdf`;
  const disposition = query.has("download") ? "attachment" : "inline";
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="${name}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
