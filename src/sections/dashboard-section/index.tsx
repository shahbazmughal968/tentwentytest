"use client";

import {
  useDashboard,
  type TimesheetStatus,
} from "@/sections/dashboard-section/useDashboard";
import { Toast } from "@/components/toast";

const statusClasses: Record<TimesheetStatus, string> = {
  COMPLETED: "bg-[#dcf5ea] text-[#1f8a58]",
  INCOMPLETE: "bg-[#fff4cc] text-[#8d7700]",
  MISSING: "bg-[#f8d7ea] text-[#9e2b75]",
};

export const DashboardSection = () => {
  const {
    fromDate,
    toDate,
    isDateRangeOpen,
    selectedStatus,
    pageSize,
    isLoading,
    error,
    isDateRangeInvalid,
    paginatedTimesheets,
    currentPage,
    totalPages,
    dateRangeLabel,
    visiblePageNumbers,
    setIsDateRangeOpen,
    onFromDateChange,
    onToDateChange,
    onStatusChange,
    onPageSizeChange,
    clearDateRange,
    clearError,
    setRequestedPage,
  } = useDashboard();

  return (
    <section className="mx-auto w-full max-w-[1040px] px-3 py-6 md:px-8 md:py-10">
      {error ? <Toast message={error} onClose={clearError} /> : null}
      <div className="rounded-lg border border-[#e7e7e7] bg-white p-5 md:p-7">
        <h1 className="text-[28px] font-semibold leading-none text-[#1f1f1f] md:text-[34px]">
          Your Timesheets
        </h1>

        <div className="mt-5 flex flex-wrap gap-3">
          <div className="relative w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsDateRangeOpen((prev) => !prev)}
              className="flex h-10 w-full min-w-[170px] items-center justify-between rounded-md border border-[#e0e0e0] bg-white px-3 text-sm text-[#666] sm:w-auto"
            >
              <span className="truncate">{dateRangeLabel}</span>
              <span className="text-xs">▼</span>
            </button>

            {isDateRangeOpen ? (
              <div className="absolute left-0 top-11 z-10 w-full min-w-[260px] rounded-md border border-[#e7e7e7] bg-white p-3 shadow-sm sm:w-[280px]">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-[#6a6a6a]">
                    From
                  </label>
                  <input
                    type="date"
                    aria-label="From date"
                    value={fromDate}
                    onChange={(event) => onFromDateChange(event.target.value)}
                    className="h-10 w-full rounded-md border border-[#e0e0e0] bg-white px-3 text-sm text-[#666] outline-none"
                  />
                </div>
                <div className="mt-3 space-y-2">
                  <label className="block text-xs font-medium text-[#6a6a6a]">
                    To
                  </label>
                  <input
                    type="date"
                    aria-label="To date"
                    value={toDate}
                    onChange={(event) => onToDateChange(event.target.value)}
                    className="h-10 w-full rounded-md border border-[#e0e0e0] bg-white px-3 text-sm text-[#666] outline-none"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={clearDateRange}
                    className="text-xs font-medium text-[#2f64d6] hover:underline"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDateRangeOpen(false)}
                    className="h-8 rounded-md border border-[#e0e0e0] px-3 text-xs text-[#666]"
                  >
                    Apply
                  </button>
                </div>
              </div>
            ) : null}
          </div>
          <select
            aria-label="Status"
            value={selectedStatus}
            onChange={(event) => onStatusChange(event.target.value)}
            className="h-10 w-full rounded-md border border-[#e0e0e0] bg-white px-3 text-sm text-[#666] outline-none sm:w-auto"
          >
            <option value="all">Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="INCOMPLETE">Incomplete</option>
            <option value="MISSING">Missing</option>
          </select>
        </div>
        {isDateRangeInvalid ? (
          <p className="mt-2 text-xs font-medium text-red-600">
            From date must be before or equal to To date.
          </p>
        ) : null}

        <div className="mt-5 overflow-x-auto rounded-md border border-[#ececec]">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="h-11 border-b border-[#ececec] bg-[#fafafa] text-left text-[10px] font-semibold tracking-wide text-[#8a8a8a] md:text-[11px]">
                <th className="px-4">WEEK # ↓</th>
                <th className="px-4">DATE ↓</th>
                <th className="px-4">STATUS ↓</th>
                <th className="px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="text-xs text-[#2f2f2f] md:text-sm">
              {isLoading ? (
                <tr className="h-14 border-b border-[#f0f0f0]">
                  <td className="px-4 text-[#7b7b7b]" colSpan={4}>
                    Loading timesheets...
                  </td>
                </tr>
              ) : null}

              {!isLoading && paginatedTimesheets.length === 0 ? (
                <tr className="h-14 border-b border-[#f0f0f0]">
                  <td className="px-4 text-[#7b7b7b]" colSpan={4}>
                    No timesheets found.
                  </td>
                </tr>
              ) : null}

              {!isLoading
                ? paginatedTimesheets.map((item) => (
                    <tr
                      key={item.id}
                      className="h-14 border-b border-[#f0f0f0]"
                    >
                      <td className="px-4">{item.week}</td>
                      <td className="px-4 text-[#616161]">{item.dateRange}</td>
                      <td className="px-4">
                        <span
                          className={`inline-flex rounded px-2 py-1 text-[10px] font-semibold tracking-wide ${statusClasses[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 text-right">
                        <button
                          type="button"
                          className="text-xs font-medium text-[#2f64d6] hover:underline md:text-sm"
                        >
                          {item.actionLabel}
                        </button>
                      </td>
                    </tr>
                  ))
                : null}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="h-9 w-full rounded-md border border-[#e3e3e3] bg-white px-3 text-sm text-[#777] outline-none sm:w-auto"
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={15}>15 per page</option>
          </select>

          <div className="flex w-full items-center overflow-x-auto rounded-md border border-[#e9e9e9] text-sm text-[#6c6c6c] sm:w-auto">
            <button
              type="button"
              onClick={() => setRequestedPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="h-9 px-3 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            {visiblePageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setRequestedPage(pageNumber)}
                className={`h-9 border-l border-[#ececec] px-3 leading-9 ${
                  currentPage === pageNumber
                    ? "bg-[#f3f6ff] text-[#315fd3]"
                    : ""
                }`}
              >
                {pageNumber}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setRequestedPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className="h-9 border-l border-[#ececec] px-3 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <footer className="mt-4 rounded-lg border border-[#e7e7e7] bg-white py-5 text-center text-sm text-[#8a8a8a]">
        © 2024 tentwenty. All rights reserved.
      </footer>
    </section>
  );
};
