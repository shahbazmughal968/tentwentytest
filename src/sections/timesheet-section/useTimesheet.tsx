"use client";

import { useEffect, useMemo, useState } from "react";

export type TimesheetEntry = {
  id: number;
  date: string;
  projectName: string;
  workType: string;
  taskDescription: string;
  hours: number;
};

type TimesheetResponse = {
  weekLabel: string;
  weekHours: number;
  data: TimesheetEntry[];
};

export type TimesheetEntryInput = {
  date: string;
  projectName: string;
  workType: string;
  taskDescription: string;
  hours: number;
};

const weekDates = [
  "2024-01-21",
  "2024-01-22",
  "2024-01-23",
  "2024-01-24",
  "2024-01-25",
];

const formatDayLabel = (dateValue: string) => {
  const date = new Date(dateValue);
  const month = date.toLocaleString("en-US", { month: "short" });
  return `${month} ${date.getDate()}`;
};

export const useTimesheet = () => {
  const [entries, setEntries] = useState<TimesheetEntry[]>([]);
  const [weekLabel, setWeekLabel] = useState("21 - 26 January, 2024");
  const [weekHours, setWeekHours] = useState(40);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingEntry, setIsSavingEntry] = useState(false);
  const [deletingEntryId, setDeletingEntryId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [menuEntryId, setMenuEntryId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<TimesheetEntry | null>(null);
  const [selectedDate, setSelectedDate] = useState(weekDates[0]);

  useEffect(() => {
    const loadTimesheet = async () => {
      try {
        setIsLoading(true);
        setError("");
        const response = await fetch("/api/timesheets", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Unable to load timesheet");
        }

        const payload = (await response.json()) as TimesheetResponse;
        setEntries(payload.data);
        setWeekLabel(payload.weekLabel);
        setWeekHours(payload.weekHours);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    };

    void loadTimesheet();
  }, []);

  const groupedEntries = useMemo(() => {
    return weekDates.map((date) => ({
      date,
      dayLabel: formatDayLabel(date),
      entries: entries.filter((entry) => entry.date === date),
    }));
  }, [entries]);

  const totalHours = useMemo(() => {
    return entries.reduce((sum, item) => sum + item.hours, 0);
  }, [entries]);

  const progress = Math.min(100, Math.round((totalHours / weekHours) * 100));

  const openAddModal = (date: string) => {
    setSelectedDate(date);
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const openEditModal = (entry: TimesheetEntry) => {
    setSelectedDate(entry.date);
    setEditingEntry(entry);
    setIsModalOpen(true);
    setMenuEntryId(null);
  };

  const submitEntry = async (input: TimesheetEntryInput) => {
    setError("");
    setIsSavingEntry(true);
    try {
      if (editingEntry) {
        const response = await fetch(`/api/timesheets/${editingEntry.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });

        if (!response.ok) {
          throw new Error("Unable to update entry");
        }

        const updatedPayload = (await response.json()) as { data: TimesheetEntry };
        setEntries((current) =>
          current.map((entry) =>
            entry.id === editingEntry.id ? updatedPayload.data : entry,
          ),
        );
      } else {
        const response = await fetch("/api/timesheets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });

        if (!response.ok) {
          throw new Error("Unable to create entry");
        }

        const createdPayload = (await response.json()) as { data: TimesheetEntry };
        setEntries((current) => [...current, createdPayload.data]);
      }

      setIsModalOpen(false);
      setEditingEntry(null);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Request failed");
      throw submitError;
    } finally {
      setIsSavingEntry(false);
    }
  };

  const removeEntry = async (id: number) => {
    setError("");
    setDeletingEntryId(id);
    try {
      const response = await fetch(`/api/timesheets/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Unable to delete entry");
      }
      setEntries((current) => current.filter((entry) => entry.id !== id));
      setMenuEntryId(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Request failed");
    } finally {
      setDeletingEntryId(null);
    }
  };

  const clearError = () => setError("");

  return {
    groupedEntries,
    isLoading,
    isSavingEntry,
    deletingEntryId,
    error,
    clearError,
    weekLabel,
    weekHours,
    totalHours,
    progress,
    menuEntryId,
    setMenuEntryId,
    isModalOpen,
    setIsModalOpen,
    selectedDate,
    openAddModal,
    openEditModal,
    submitEntry,
    removeEntry,
    editingEntry,
  };
};
