import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // Summarize states
  summaryData: null,
  summaryLoading: false,
  summaryError: null,

  // Course summarize states
  courseSummaryData: null,
  courseSummaryLoading: false,
  courseSummaryError: null,

  // Batch summarize states
  batchSummaryData: null,
  batchSummaryLoading: false,
  batchSummaryError: null,

  // General AI error
  aiError: null,
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    // SUMMARIZE CONTENT
    summarizeStart: (state) => {
      state.summaryLoading = true;
      state.summaryError = null;
    },

    summarizeSuccess: (state, { payload }) => {
      state.summaryLoading = false;
      state.summaryData = payload;
      state.summaryError = null;
    },

    summarizeFailure: (state, { payload }) => {
      state.summaryLoading = false;
      state.summaryError = payload;
    },

    // SUMMARIZE COURSE CONTENT
    summarizeCourseStart: (state) => {
      state.courseSummaryLoading = true;
      state.courseSummaryError = null;
    },

    summarizeCourseSuccess: (state, { payload }) => {
      state.courseSummaryLoading = false;
      state.courseSummaryData = payload;
      state.courseSummaryError = null;
    },

    summarizeCourseFailure: (state, { payload }) => {
      state.courseSummaryLoading = false;
      state.courseSummaryError = payload;
    },

    // BATCH SUMMARIZE
    summarizeBatchStart: (state) => {
      state.batchSummaryLoading = true;
      state.batchSummaryError = null;
    },

    summarizeBatchSuccess: (state, { payload }) => {
      state.batchSummaryLoading = false;
      state.batchSummaryData = payload;
      state.batchSummaryError = null;
    },

    summarizeBatchFailure: (state, { payload }) => {
      state.batchSummaryLoading = false;
      state.batchSummaryError = payload;
    },

    // CLEAR ERROR
    clearError: (state) => {
      state.aiError = null;
      state.summaryError = null;
      state.courseSummaryError = null;
      state.batchSummaryError = null;
    },

    // RESET SUMMARY DATA
    resetSummaryData: (state) => {
      state.summaryData = null;
      state.courseSummaryData = null;
      state.batchSummaryData = null;
    },
  },
});

export const {
  summarizeStart,
  summarizeSuccess,
  summarizeFailure,
  summarizeCourseStart,
  summarizeCourseSuccess,
  summarizeCourseFailure,
  summarizeBatchStart,
  summarizeBatchSuccess,
  summarizeBatchFailure,
  clearError,
  resetSummaryData,
} = aiSlice.actions;

export default aiSlice.reducer;
