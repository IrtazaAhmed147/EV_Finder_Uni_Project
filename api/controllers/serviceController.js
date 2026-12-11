import Service from '../models/serviceModel.js';

import { successHandler, errorHandler } from '../utils/responseHandler.js';


// GET NEARBY SERVICES
export const getNearbyServices = async (req, res) => {
    try {
        console.log("req.query:", req.query);
        const { lat, lng, radius = 10, type } = req.query;

        if (lat === undefined || lng === undefined) {
            return errorHandler(res, 400, 'Latitude and longitude are required', null);
        }

        const latitude = Number(lat);
        const longitude = Number(lng);
        const radiusKm = Number(radius);

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return errorHandler(res, 400, 'Invalid coordinates', null);
        }
        
        if (!Number.isFinite(radiusKm) || radiusKm <= 0) {
            return errorHandler(res, 400, 'Invalid radius', null);
        }
        console.log("checkpoint 1: lat, lng, radius, type", lat, lng, radius, type);
        const allowedTypes = [
            'charging',
            'repair',
            'battery-swap',
            'towing',
            'puncture'
        ];

        if (type && !allowedTypes.includes(type)) {
            return errorHandler(res, 400, 'Invalid service type', null);
        }

        const query = {
            isAvailable: true
        };

        if (type) {
            query.type = type;
        }
        console.log("checkpoint 2:");

        const services = await Service.find({
            ...query,
            location: {
                $near: {
                    $geometry: { type: 'Point', coordinates: [longitude, latitude] },
                    $maxDistance: radiusKm * 1000
                }
            }
        });
        console.log("services ==>>>",services);
        
        return successHandler(
            res,
            200,
            'Nearby services fetched successfully',
            services
        );

    } catch (error) {
        console.log("error", error);

        return errorHandler(res, 500, error.message, null);
    }
};


// GET SERVICE BY ID
export const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findById(id)
            .populate('provider', 'name phone email');

        if (!service) {
            return errorHandler(res, 404, 'Service not found', null);
        }

        return successHandler(
            res,
            200,
            'Service fetched successfully',
            service
        );

    } catch (error) {
        if (error.name === 'CastError') {
            return errorHandler(res, 400, 'Invalid service ID', null);
        }

        return errorHandler(res, 500, error.message, null);
    }
};


// GET PROVIDER'S OWN SERVICES
export const getMyServices = async (req, res) => {
    try {
        const services = await Service.find({
            provider: req.user.id
        }).sort({ createdAt: -1 });

        return successHandler(
            res,
            200,
            'Your services fetched successfully',
            services
        );

    } catch (error) {
        return errorHandler(res, 500, error.message, null);
    }
};


// CREATE SERVICE
export const createService = async (req, res) => {
    try {
        const {
            title,
            type,
            description,
            price,
            priceUnit,
            phone,
            address,
            location
        } = req.body;

        if (!title || !type || !location) {
            return errorHandler(
                res,
                400,
                'Title, type and location are required',
                null
            );
        }

        const allowedTypes = [
            'charging',
            'repair',
            'battery-swap',
            'towing',
            'puncture'
        ];

        if (!allowedTypes.includes(type)) {
            return errorHandler(res, 400, 'Invalid service type', null);
        }

        if (
            location.type !== 'Point' ||
            !Array.isArray(location.coordinates) ||
            location.coordinates.length !== 2
        ) {
            return errorHandler(res, 400, 'Invalid location format', null);
        }

        const [lng, lat] = location.coordinates;

        if (
            !Number.isFinite(lng) ||
            !Number.isFinite(lat) ||
            lng < -180 ||
            lng > 180 ||
            lat < -90 ||
            lat > 90
        ) {
            return errorHandler(res, 400, 'Invalid location coordinates', null);
        }

        const service = await Service.create({
            provider: req.user.id,
            title,
            type,
            description,
            price,
            priceUnit,
            phone,
            address,
            location: {
                type: 'Point',
                coordinates: [lng, lat]
            }
        });

        return successHandler(
            res,
            201,
            'Service created successfully',
            service
        );

    } catch (error) {
        return errorHandler(res, 500, error.message, null);
    }
};


// UPDATE SERVICE
export const updateService = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findById(id);

        if (!service) {
            return errorHandler(res, 404, 'Service not found', null);
        }

        // Check ownership
        if (service.provider.toString() !== req.user.id) {
            return errorHandler(
                res,
                403,
                'You are not allowed to update this service',
                null
            );
        }

        const allowedFields = [
            'title',
            'type',
            'description',
            'price',
            'priceUnit',
            'phone',
            'address',
            'isAvailable'
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                service[field] = req.body[field];
            }
        });

        // Validate service type if updated
        if (req.body.type !== undefined) {
            const allowedTypes = [
                'charging',
                'repair',
                'battery-swap',
                'towing',
                'puncture'
            ];

            if (!allowedTypes.includes(req.body.type)) {
                return errorHandler(res, 400, 'Invalid service type', null);
            }
        }

        // Update location if provided
        if (req.body.location !== undefined) {
            const location = req.body.location;

            if (
                location.type !== 'Point' ||
                !Array.isArray(location.coordinates) ||
                location.coordinates.length !== 2
            ) {
                return errorHandler(res, 400, 'Invalid location format', null);
            }

            const [lng, lat] = location.coordinates;

            if (
                !Number.isFinite(lng) ||
                !Number.isFinite(lat) ||
                lng < -180 ||
                lng > 180 ||
                lat < -90 ||
                lat > 90
            ) {
                return errorHandler(res, 400, 'Invalid location coordinates', null);
            }

            service.location = {
                type: 'Point',
                coordinates: [lng, lat]
            };
        }

        await service.save();

        return successHandler(
            res,
            200,
            'Service updated successfully',
            service
        );

    } catch (error) {
        if (error.name === 'CastError') {
            return errorHandler(res, 400, 'Invalid service ID', null);
        }

        return errorHandler(res, 500, error.message, null);
    }
};


// DELETE SERVICE
export const deleteService = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findById(id);

        if (!service) {
            return errorHandler(res, 404, 'Service not found', null);
        }

        // Check ownership
        if (service.provider.toString() !== req.user.id) {
            return errorHandler(
                res,
                403,
                'You are not allowed to delete this service',
                null
            );
        }

        await service.deleteOne();

        return successHandler(
            res,
            200,
            'Service deleted successfully',
            null
        );

    } catch (error) {
        if (error.name === 'CastError') {
            return errorHandler(res, 400, 'Invalid service ID', null);
        }

        return errorHandler(res, 500, error.message, null);
    }
};