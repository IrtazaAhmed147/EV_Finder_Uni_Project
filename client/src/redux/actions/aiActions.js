import api from '../../utils/common.js'
import { handleApiError, notify } from '../../utils/HelperFunctions.js'
import {
  summarizeStart,
  summarizeSuccess,
  summarizeFailure,
  summarizeCourseStart,
  summarizeCourseSuccess,
  summarizeCourseFailure,
  summarizeBatchStart,
  summarizeBatchSuccess,
  summarizeBatchFailure,
  clearError
} from "../slices/aiSlice"

// Auto Summarize Content
export const autoSummarizeContent = (formData, ) => async (dispatch) => {
  try {
    dispatch(summarizeStart())

    const res = await api.post('/ai/summarize', 
      formData,

      {headers: { 'Content-Type': 'multipart/form-data' }, withCredentials: true }
    )

    if (res?.data?.success) {
      dispatch(summarizeSuccess(res?.data?.data))
      notify('Content summarized successfully', 'success')
      return res?.data?.data
    }
  } catch (error) {
    console.error('Summarize Content Error:', error)
    handleApiError(error, dispatch, summarizeFailure)
  }
}

// Summarize Course Content
export const summarizeCourseContentAction = (courseData, length = 'medium') => async (dispatch) => {
  try {
    dispatch(summarizeCourseStart())

    const payload = {
      courseTitle: courseData.title,
      courseDescription: courseData.description,
      modules: courseData.modules || [],
      length
    }

    const res = await api.post('/ai/summarize-course',
      payload,
      { withCredentials: true }
    )

    if (res?.data?.success) {
      dispatch(summarizeCourseSuccess(res?.data?.data))
      notify('Course summarized successfully', 'success')
      return res?.data?.data
    }
  } catch (error) {
    console.error('Summarize Course Error:', error)
    handleApiError(error, dispatch, summarizeCourseFailure)
  }
}

// Batch Summarize Multiple Contents
export const summarizeBatchAction = (contentArray, length = 'medium') => async (dispatch) => {
  try {
    dispatch(summarizeBatchStart())

    const res = await api.post('/ai/summarize-batch',
      { contents: contentArray, length },
      { withCredentials: true }
    )

    if (res?.data?.success) {
      dispatch(summarizeBatchSuccess(res?.data?.data))
      notify('Batch summarization completed', 'success')
      return res?.data?.data
    }
  } catch (error) {
    console.error('Batch Summarize Error:', error)
    handleApiError(error, dispatch, summarizeBatchFailure)
  }
}

// Clear AI Errors
export const clearAIError = () => (dispatch) => {
  dispatch(clearError())
}
