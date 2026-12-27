import type { NextRequest } from "next/server";
import { today } from "@/lib/dates";
import {
  applyFilters,
  listProjectRecords,
  readFilters,
  toCsv,
} from "@/lib/reports";
import { authorizeRequest } from "@/lib/request";

type Context = { params: Promise<{ project: string }> };

/** Downloads the records that match the report's current filters. */
export async function GET(request: NextRequest, { params }: Context) {
  const access = await authorizeRequest((await params).project, "viewReports");
  if (access instanceof Response) return access;
  const filters = readFilters(Object.fromEntries(request.nextUrl.searchParams));
  const csv = toCsv(applyFilters(listProjectRecords(access), filters));
  const name = `demo-${access.project.slug}-sessions-${today()}.csv`;
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
