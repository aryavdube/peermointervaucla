import type { NextRequest } from "next/server";
import { readMedia } from "@/lib/media";
import { authorizeRequest } from "@/lib/request";

type Context = { params: Promise<{ project: string; file: string }> };

/** Serves an uploaded PDF or image to members who are allowed to see it. */
export async function GET(_request: NextRequest, { params }: Context) {
  const { project, file: id } = await params;
  const access = await authorizeRequest(project, "view");
  if (access instanceof Response) return access;
  const media = readMedia(access, id);
  if (!media) return new Response("File not found.", { status: 404 });
  return new Response(new Uint8Array(media.bytes), {
    headers: {
      "Content-Type": media.mime,
      "Content-Disposition": `inline; filename="${media.name}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
