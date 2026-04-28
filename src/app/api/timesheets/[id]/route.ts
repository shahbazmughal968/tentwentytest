import { NextResponse } from "next/server";
import { deleteEntry, updateEntry } from "@/data/timesheet-store";

type RouteContext = {
  params: Promise<{ id: string }>;
};

type UpdateEntryBody = {
  date?: string;
  projectName?: string;
  workType?: string;
  taskDescription?: string;
  hours?: number;
};

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const numericId = Number(id);

  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  const body = (await request.json()) as UpdateEntryBody;
  const updated = updateEntry(numericId, body);

  if (!updated) {
    return NextResponse.json({ message: "Entry not found" }, { status: 404 });
  }

  return NextResponse.json({ data: updated }, { status: 200 });
}

export async function DELETE(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const numericId = Number(id);

  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  const deleted = deleteEntry(numericId);
  if (!deleted) {
    return NextResponse.json({ message: "Entry not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
