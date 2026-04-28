"use client";

import { Toast } from "@/components/toast";
import { AddEntryModal } from "@/sections/timesheet-section/add-entry-modal";
import { useTimesheet } from "@/sections/timesheet-section/useTimesheet";

export const TimeSheetSection = () => {
  const {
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
  } = useTimesheet();

  return (
    <section className="mx-auto w-full max-w-[1040px] px-3 py-6 md:px-8 md:py-10">
      {error ? <Toast message={error} onClose={clearError} /> : null}

      <div className="rounded-lg border border-[#e7e7e7] bg-white p-4 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[34px] font-semibold leading-none text-[#1f1f1f]">
              This week&apos;s timesheet
            </h1>
            <p className="mt-4 text-sm text-[#8a8a8a]">{weekLabel}</p>
          </div>
          <div className="w-full max-w-[190px]">
            <p className="text-right text-sm text-[#202020]">
              {totalHours}/{weekHours} hrs
            </p>
            <progress
              value={progress}
              max={100}
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-[#f0f0f0] [&::-webkit-progress-value]:bg-[#f58b4a]"
            />
            <p className="mt-1 text-right text-xs text-[#a0a0a0]">{progress}%</p>
          </div>
        </div>

        {isLoading ? (
          <p className="mt-6 text-sm text-[#7b7b7b]">Loading timesheet...</p>
        ) : (
          <div className="mt-6 space-y-6">
            {groupedEntries.map((day) => (
              <div key={day.date} className="grid grid-cols-[64px_1fr] gap-3">
                <p className="pt-2 text-[28px] font-semibold leading-none text-[#1f1f1f]">
                  {day.dayLabel}
                </p>
                <div className="space-y-2">
                  {day.entries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex h-11 items-center gap-2 rounded-md border border-[#ececec] px-3"
                    >
                      <p className="flex-1 truncate text-sm text-[#202020]">
                        {entry.taskDescription}
                      </p>
                      <p className="text-sm text-[#9a9a9a]">{entry.hours} hrs</p>
                      <span className="rounded bg-[#eaf1ff] px-2 py-1 text-xs text-[#2f64d6]">
                        {entry.projectName}
                      </span>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-7 text-center text-lg leading-none text-[#999]"
                          disabled={deletingEntryId === entry.id}
                          onClick={() =>
                            setMenuEntryId((prev) =>
                              prev === entry.id ? null : entry.id,
                            )
                          }
                        >
                          {deletingEntryId === entry.id ? (
                            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#999]/40 border-t-[#999]" />
                          ) : (
                            "..."
                          )}
                        </button>
                        {menuEntryId === entry.id ? (
                          <div className="absolute right-0 top-7 z-10 w-[90px] rounded-md border border-[#ececec] bg-white py-1 shadow-sm">
                            <button
                              type="button"
                              onClick={() => openEditModal(entry)}
                              disabled={deletingEntryId === entry.id}
                              className="block w-full px-3 py-1 text-left text-xs text-[#4f4f4f] hover:bg-[#f7f7f7]"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => void removeEntry(entry.id)}
                              disabled={deletingEntryId === entry.id}
                              className="block w-full px-3 py-1 text-left text-xs text-[#e24a4a] hover:bg-[#fff1f1] disabled:opacity-60"
                            >
                              {deletingEntryId === entry.id ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => openAddModal(day.date)}
                    className="flex h-11 w-full items-center justify-center rounded-md border border-dashed border-[#d9d9d9] text-sm font-medium text-[#72809a] hover:bg-[#f9fbff]"
                  >
                    + Add new task
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="mt-4 rounded-lg border border-[#e7e7e7] bg-white py-5 text-center text-sm text-[#8a8a8a]">
        © 2024 tentwenty. All rights reserved.
      </footer>

      <AddEntryModal
        isOpen={isModalOpen}
        selectedDate={selectedDate}
        editingEntry={editingEntry}
        isSaving={isSavingEntry}
        onClose={() => setIsModalOpen(false)}
        onSubmit={submitEntry}
      />
    </section>
  );
};
