"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { TimesheetEntry, TimesheetEntryInput } from "@/sections/timesheet-section/useTimesheet";

type AddEntryModalProps = {
  isOpen: boolean;
  selectedDate: string;
  editingEntry: TimesheetEntry | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (input: TimesheetEntryInput) => Promise<void>;
};

const formSchema = Yup.object({
  projectName: Yup.string().required("Project is required"),
  workType: Yup.string().required("Type of work is required"),
  taskDescription: Yup.string().required("Task description is required"),
  hours: Yup.number().min(1).max(12).required("Hours are required"),
});

export const AddEntryModal = ({
  isOpen,
  selectedDate,
  editingEntry,
  isSaving,
  onClose,
  onSubmit,
}: AddEntryModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-[560px] rounded-md bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#ececec] px-4 py-3">
          <h3 className="text-xl font-semibold text-[#1f1f1f]">
            {editingEntry ? "Edit Entry" : "Add New Entry"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="text-xl text-[#9c9c9c] hover:text-[#4f4f4f]"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <Formik
          initialValues={{
            projectName: editingEntry?.projectName ?? "Project Name",
            workType: editingEntry?.workType ?? "Bug fixes",
            taskDescription: editingEntry?.taskDescription ?? "",
            hours: editingEntry?.hours ?? 4,
          }}
          validationSchema={formSchema}
          enableReinitialize
          onSubmit={async (values, helpers) => {
            try {
              await onSubmit({
                date: selectedDate,
                projectName: values.projectName,
                workType: values.workType,
                taskDescription: values.taskDescription,
                hours: Number(values.hours),
              });
            } catch {
              helpers.setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, values, setFieldValue }) => (
            <Form className="px-4 py-4">
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-[#2e2e2e]">
                    Select Project *
                  </label>
                  <Field
                    as="select"
                    name="projectName"
                    className="h-10 w-full rounded-md border border-[#d9d9d9] bg-white px-3 text-sm text-[#555] outline-none"
                  >
                    <option value="Project Name">Project Name</option>
                    <option value="Website Revamp">Website Revamp</option>
                    <option value="Mobile App">Mobile App</option>
                  </Field>
                  <ErrorMessage
                    name="projectName"
                    component="p"
                    className="mt-1 text-xs text-red-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-[#2e2e2e]">
                    Type of Work *
                  </label>
                  <Field
                    as="select"
                    name="workType"
                    className="h-10 w-full rounded-md border border-[#d9d9d9] bg-white px-3 text-sm text-[#555] outline-none"
                  >
                    <option value="Bug fixes">Bug fixes</option>
                    <option value="Homepage Development">Homepage Development</option>
                    <option value="Code Review">Code Review</option>
                  </Field>
                  <ErrorMessage
                    name="workType"
                    component="p"
                    className="mt-1 text-xs text-red-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-[#2e2e2e]">
                    Task description *
                  </label>
                  <Field
                    as="textarea"
                    name="taskDescription"
                    rows={4}
                    placeholder="Write text here ..."
                    className="w-full rounded-md border border-[#d9d9d9] px-3 py-2 text-sm text-[#555] outline-none"
                  />
                  <p className="mt-1 text-xs text-[#979797]">A note for extra info</p>
                  <ErrorMessage
                    name="taskDescription"
                    component="p"
                    className="mt-1 text-xs text-red-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-[#2e2e2e]">
                    Hours *
                  </label>
                  <div className="flex w-fit items-center rounded-md border border-[#d9d9d9]">
                    <button
                      type="button"
                      onClick={() =>
                        setFieldValue("hours", Math.max(1, Number(values.hours) - 1))
                      }
                      className="h-8 w-8 border-r border-[#d9d9d9] text-[#6d6d6d]"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm text-[#555]">
                      {values.hours}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFieldValue("hours", Math.min(12, Number(values.hours) + 1))
                      }
                      className="h-8 w-8 border-l border-[#d9d9d9] text-[#6d6d6d]"
                    >
                      +
                    </button>
                  </div>
                  <ErrorMessage
                    name="hours"
                    component="p"
                    className="mt-1 text-xs text-red-600"
                  />
                </div>
              </div>

              <div className="mt-5 flex gap-2 border-t border-[#ececec] pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting || isSaving}
                  className="flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-[#2663eb] text-sm font-medium text-white disabled:opacity-70"
                >
                  {isSaving ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
                  ) : null}
                  {editingEntry ? "Update entry" : "Add entry"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSaving}
                  className="h-10 flex-1 rounded-md border border-[#d9d9d9] text-sm text-[#555] disabled:opacity-70"
                >
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
