import { NextResponse } from "next/server";
import { addEntry, getEntries } from "@/data/timesheet-store";

type CreateEntryBody = {
  date?: string;
  projectName?: string;
  workType?: string;
  taskDescription?: string;
  hours?: number;
};

export async function GET() {
  return NextResponse.json(
    {
      weekLabel: "21 - 26 January, 2024",
      weekHours: 40,
      data: getEntries(),
    },
    { status: 200 },
  );
}

export async function POST(request: Request) {
  const body = (await request.json()) as CreateEntryBody;

  if (
    !body.date ||
    !body.projectName ||
    !body.workType ||
    !body.taskDescription ||
    typeof body.hours !== "number"
  ) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const created = addEntry({
    date: body.date,
    projectName: body.projectName,
    workType: body.workType,
    taskDescription: body.taskDescription,
    hours: body.hours,
  });

  return NextResponse.json({ data: created }, { status: 201 });
}
