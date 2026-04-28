import { NextResponse } from "next/server";

const statuses = ["COMPLETED", "INCOMPLETE", "MISSING"] as const;

const toIsoDate = (date: Date) => date.toISOString().split("T")[0];

const dateRangeLabel = (startDate: Date, endDate: Date) => {
  const startDay = startDate.getUTCDate();
  const endDay = endDate.getUTCDate();
  const startMonth = startDate.toLocaleString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  const endMonth = endDate.toLocaleString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  const year = startDate.getUTCFullYear();

  if (startMonth === endMonth) {
    return `${startDay} - ${endDay} ${startMonth}, ${year}`;
  }

  return `${startDay} ${startMonth} - ${endDay} ${endMonth}, ${year}`;
};

const mockTimesheets = Array.from({ length: 30 }, (_, index) => {
  const week = index + 1;
  const startDate = new Date(Date.UTC(2024, 0, 1 + index * 7));
  const endDate = new Date(Date.UTC(2024, 0, 5 + index * 7));
  const status = statuses[index % statuses.length];

  return {
    id: week,
    week,
    dateRange: dateRangeLabel(startDate, endDate),
    startDate: toIsoDate(startDate),
    endDate: toIsoDate(endDate),
    status,
    actionLabel:
      status === "COMPLETED"
        ? "View"
        : status === "INCOMPLETE"
          ? "Update"
          : "Create",
  };
});

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 450));

  return NextResponse.json(
    {
      data: mockTimesheets,
    },
    { status: 200 },
  );
}
