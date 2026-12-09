import api from "../../utils/common.js";
import { handleApiError } from "../../utils/HelperFunctions.js";
import {
    fetchResourcesStart,
    fetchResourcesSuccess,
    fetchResourcesFailure,
    fetchSingleResourceStart,
    fetchSingleResourceSuccess,
    fetchSingleResourceFailure,
    createResourceStart,
    createResourceSuccess,
    createResourceFailure,
    deleteResourceStart,
    deleteResourceSuccess,
    deleteResourceFailure
} from "../slices/resourceSlice";

// UPLOAD RESOURCE
export const uploadResourceAction = (courseId, data) => async (dispatch) => {
    try {
        dispatch(createResourceStart());
        const token = localStorage.getItem("token");

        const res = await api.post(`/resource/course/${courseId}/`, data, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
        });

        dispatch(createResourceSuccess(res.data.data));
        return res.data.message;
    } catch (error) {
        handleApiError(error, dispatch, createResourceFailure);
    }
};

// GET ALL RESOURCES (Admin)
export const getAllResourcesAction = () => async (dispatch) => {
    try {
        dispatch(fetchResourcesStart());
        const token = localStorage.getItem("token");

        const res = await api.get("/resource/all", {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
        });

        dispatch(fetchResourcesSuccess(res.data.data));
        return res.data.data;
    } catch (error) {
        handleApiError(error, dispatch, fetchResourcesFailure);
    }
};

// GET RESOURCES OF A COURSE
export const getCourseResourcesAction = (courseId, type,skip, limit) => async (dispatch) => {
    try {
        dispatch(fetchResourcesStart());
        const token = localStorage.getItem("token");

        const res = await api.get(`/resource/courses/${courseId}/`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
            params: { type, skip, limit }
        });

        dispatch(fetchResourcesSuccess(res.data.data?.resourcesData));
    console.log(res.data.data?.resourcesData);
    
        return res.data?.data;
    } catch (error) {
        handleApiError(error, dispatch, fetchResourcesFailure);
    }
};

// GET SINGLE RESOURCE
export const getSingleResourceAction = (id) => async (dispatch) => {
    try {
        dispatch(fetchSingleResourceStart());
        const token = localStorage.getItem("token");

        const res = await api.get(`/resource/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
        });

        dispatch(fetchSingleResourceSuccess(res.data.data));
        return res.data.data;
    } catch (error) {
        handleApiError(error, dispatch, fetchSingleResourceFailure);
    }
};

// DELETE RESOURCE
export const deleteResourceAction = (id, courseId, type) => async (dispatch) => {

    try {
        dispatch(deleteResourceStart());
        const token = localStorage.getItem("token");

        const res = await api.delete(`/resource/${id}/course/${courseId}`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
            params: { type }
        });

        dispatch(deleteResourceSuccess(id));
        return res.data.message;
    } catch (error) {
        handleApiError(error, dispatch, deleteResourceFailure);
    }
};
export const deleteSelectedResourceAction = (ids, type = 'image') => async (dispatch) => {
    console.log(ids);
    
    try {
        dispatch(deleteResourceStart());
        const token = localStorage.getItem("token");

        const res = await api.delete(`/resource/selected-delete`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
            params: { resourcesIds: JSON.stringify(ids), type }
        });

        dispatch(deleteResourceSuccess(ids));
        return res.data.message;
    } catch (error) {
        handleApiError(error, dispatch, deleteResourceFailure);
    }
};
export const deleteAllResourceAction = (courseId) => async (dispatch) => {
    try {
        dispatch(deleteResourceStart());
        const token = localStorage.getItem("token");

        const res = await api.delete(`/resource/course/${courseId}`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
        });

        dispatch(deleteResourceSuccess());
        return res.data.message;
    } catch (error) {
        handleApiError(error, dispatch, deleteResourceFailure);
    }
};
