import { NextResponse, type NextRequest } from "next/server";
import { AccessError, RequestError } from "@/lib/errors";
import { addMedia, maxUploadBytes } from "@/lib/media";
import { authorizeRequest, errorMessage, saving } from "@/lib/request";

type Context = { params: Promise<{ project: string }> };

/** Room for the form fields around the file itself. */
const formOverhead = 20_000;

function isFromThisSite(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return !origin || new URL(origin).host === host;
}

/** Receives one PDF or image for a module. The file is checked before it is stored. */
export async function POST(request: NextRequest, { params }: Context) {
  const access = await authorizeRequest((await params).project, "editContent");
  if (access instanceof Response) {
    return NextResponse.json(
      { error: "Your role does not allow uploads." },
      { status: access.status },
    );
  }
  if (!isFromThisSite(request)) {
    return NextResponse.json({ error: "Request refused." }, { status: 403 });
  }
  const length = Number(request.headers.get("content-length"));
  if (!length || length > maxUploadBytes + formOverhead) {
    return NextResponse.json(
      { error: "Choose a file of 4 MB or less." },
      { status: 413 },
    );
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const kind = form.get("kind");
    if (!(file instanceof File) || (kind !== "pdf" && kind !== "image")) {
      throw new RequestError("Choose a file to upload.");
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    const saved = await saving(() =>
      addMedia(access, {
        moduleId: Number(form.get("moduleId")),
        kind,
        name: file.name,
        bytes,
      }),
    );
    return NextResponse.json(saved);
  } catch (error) {
    const status = error instanceof AccessError ? 403 : 400;
    return NextResponse.json({ error: errorMessage(error) }, { status });
  }
}
