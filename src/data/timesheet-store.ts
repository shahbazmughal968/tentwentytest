export type TimesheetEntry = {
  id: number;
  date: string;
  projectName: string;
  workType: string;
  taskDescription: string;
  hours: number;
};

type CreateTimesheetEntryInput = Omit<TimesheetEntry, "id">;
type UpdateTimesheetEntryInput = Partial<CreateTimesheetEntryInput>;

const initialEntries: TimesheetEntry[] = [
  {
    id: 1,
    date: "2024-01-21",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 2,
    date: "2024-01-21",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 3,
    date: "2024-01-22",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 4,
    date: "2024-01-22",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 5,
    date: "2024-01-22",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 6,
    date: "2024-01-23",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 7,
    date: "2024-01-23",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 8,
    date: "2024-01-23",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 9,
    date: "2024-01-24",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
  {
    id: 10,
    date: "2024-01-24",
    projectName: "Project Name",
    workType: "Homepage Development",
    taskDescription: "Homepage Development",
    hours: 4,
  },
];

let entries = [...initialEntries];
let nextId = 11;

export const getEntries = () => entries;

export const addEntry = (input: CreateTimesheetEntryInput): TimesheetEntry => {
  const entry: TimesheetEntry = {
    id: nextId++,
    ...input,
  };
  entries = [...entries, entry];
  return entry;
};

export const updateEntry = (
  id: number,
  input: UpdateTimesheetEntryInput,
): TimesheetEntry | null => {
  const existing = entries.find((entry) => entry.id === id);
  if (!existing) {
    return null;
  }

  const updated: TimesheetEntry = { ...existing, ...input };
  entries = entries.map((entry) => (entry.id === id ? updated : entry));
  return updated;
};

export const deleteEntry = (id: number): boolean => {
  const before = entries.length;
  entries = entries.filter((entry) => entry.id !== id);
  return entries.length !== before;
};
