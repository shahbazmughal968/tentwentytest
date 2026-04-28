"use client";

import { useEffect, useMemo, useState } from "react";

export type TimesheetStatus = "COMPLETED" | "INCOMPLETE" | "MISSING";

export type TimesheetItem = {
  id: number;
  week: number;
  dateRange: string;
  startDate: string;
  endDate: string;
  status: TimesheetStatus;
  actionLabel: string;
};

type TimesheetApiResponse = {
  data: TimesheetItem[];
};

export const useDashboard = () => {
  const [timesheets, setTimesheets] = useState<TimesheetItem[]>([]);
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [isDateRangeOpen, setIsDateRangeOpen] = useState<boolean>(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [pageSize, setPageSize] = useState<number>(5);
  const [requestedPage, setRequestedPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadTimesheets = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch("/api/dashboard-timesheets", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch timesheets");
        }

        const payload = (await response.json()) as TimesheetApiResponse;
        setTimesheets(payload.data);
      } catch (fetchError) {
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Something went wrong",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadTimesheets();
  }, []);

  const isDateRangeInvalid = useMemo(() => {
    if (!fromDate || !toDate) {
      return false;
    }

    return new Date(fromDate).getTime() > new Date(toDate).getTime();
  }, [fromDate, toDate]);

  const filteredTimesheets = useMemo(() => {
    let result = [...timesheets];

    if (isDateRangeInvalid) {
      return [];
    }

    if (fromDate || toDate) {
      const selectedFrom = fromDate
        ? new Date(fromDate).getTime()
        : Number.NEGATIVE_INFINITY;
      const selectedTo = toDate
        ? new Date(toDate).getTime()
        : Number.POSITIVE_INFINITY;

      result = result.filter((item) => {
        const itemFrom = new Date(item.startDate).getTime();
        const itemTo = new Date(item.endDate).getTime();

        return itemFrom <= selectedTo && itemTo >= selectedFrom;
      });
    }

    if (selectedStatus !== "all") {
      result = result.filter((item) => item.status === selectedStatus);
    }

    return result;
  }, [fromDate, toDate, isDateRangeInvalid, selectedStatus, timesheets]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(filteredTimesheets.length / pageSize));
  }, [filteredTimesheets.length, pageSize]);

  const currentPage = Math.min(requestedPage, totalPages);

  const paginatedTimesheets = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredTimesheets.slice(startIndex, startIndex + pageSize);
  }, [currentPage, filteredTimesheets, pageSize]);

  const dateRangeLabel = useMemo(() => {
    if (!fromDate && !toDate) {
      return "Date Range";
    }

    if (fromDate && toDate) {
      return `${fromDate} - ${toDate}`;
    }

    if (fromDate) {
      return `From ${fromDate}`;
    }

    return `To ${toDate}`;
  }, [fromDate, toDate]);

  const visiblePageNumbers = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    const adjustedStart = Math.max(1, end - 4);

    return Array.from(
      { length: end - adjustedStart + 1 },
      (_, index) => adjustedStart + index,
    );
  }, [currentPage, totalPages]);

  const onFromDateChange = (value: string) => {
    setFromDate(value);
    setRequestedPage(1);
  };

  const onToDateChange = (value: string) => {
    setToDate(value);
    setRequestedPage(1);
  };

  const onStatusChange = (value: string) => {
    setSelectedStatus(value);
    setRequestedPage(1);
  };

  const onPageSizeChange = (value: number) => {
    setPageSize(value);
    setRequestedPage(1);
  };

  const clearDateRange = () => {
    setFromDate("");
    setToDate("");
    setRequestedPage(1);
  };

  const clearError = () => {
    setError("");
  };

  return {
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
  };
};
