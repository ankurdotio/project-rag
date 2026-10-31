import {
    createOrganization,
    getOrganizationById,
    getOrganizationByEmail,
    findOrganizationByIdWithRefreshToken,
    findOrganizationByEmailWithRefreshToken,
    findOrganizationByEmailWithPassword,
    updateOrganizationRefreshToken
} from "../DAO/organization.dao.js";
import { AppError } from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signAccessToken, signRefreshToken } from "../utils/jwt.js";
import { config } from "../config/env.js";





const refreshCookieName = "refreshToken_organization";
const refreshCookieOptions = Object.freeze({
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "strict",
    maxAge: 1 * 24 * 60 * 60 * 1000,
    path: "/api/v1/auth",
});

const clearCookieOptions = Object.freeze({
    httpOnly: refreshCookieOptions.httpOnly,
    secure: refreshCookieOptions.secure,
    sameSite: refreshCookieOptions.sameSite,
    path: refreshCookieOptions.path,
});


/**
 * Issues and persists an access/refresh token pair, setting the refresh cookie.
 * @param res - Express response.
 * @param data - Organization data.
 * @returns Access token response data.
 * @throws {AppError} If the user cannot be updated.
 */
async function issueTokenPair(res, data) {
    const tokenSubject = {
        role: "organization",
        id: data.id,
        email: data.email
    };
    const accessToken = signAccessToken(tokenSubject);
    const refreshToken = signRefreshToken(tokenSubject);
    const updatedUser = await updateOrganizationRefreshToken(tokenSubject.id, refreshToken);
    if (!updatedUser) {
        throw new AppError(404, "Organization not found");
    }

    res.cookie(refreshCookieName, refreshToken, refreshCookieOptions);
    return { accessToken };
}


/**
 * @name toPublicOrganization
 * @description Converts an organization object to its public representation.
 * @param {Object} organization - The organization object.
 * @returns {Object} The public representation of the organization.
 */
function toPublicOrganization(organization) {
    return {
        id: organization._id,
        name: organization.name,
        email: organization.email,
        address: organization.address,
        gst: organization.gst,
        createdAt: organization.createdAt,
        updatedAt: organization.updatedAt
    };
}




/**
 * @description Handles the registration of a new organization.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @throws {AppError} If the organization already exists or registration fails.
 * @returns {Promise<void>} Sends a success response with the registered organization and access token.
 */
export const registerOrganization = asyncHandler(async (req, res) => {
    const {
        name,
        email,
        password,
        address,
        gst
    } = req.body;

    const isOrganizationExist = await getOrganizationByEmail(email);

    if (isOrganizationExist) {
        throw new AppError("Organization already exists", 400);
    }



    const organization = await createOrganization({
        name,
        email,
        password,
        address,
        gst,
    });

    const { accessToken } = await issueTokenPair(res, {
        id: organization._id,
        email: organization.email
    });


    sendSuccess(res, 201, "Organization registered successfully", {
        organization: toPublicOrganization(organization),
        accessToken
    });
})


/**
 * @description Handles the login of an organization.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @throws {AppError} If the organization does not exist or login fails.
 * @returns {Promise<void>} Sends a success response with the access token.
 */
export const loginOrganization = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const organization = await findOrganizationByEmailWithPassword(email);

    if (!organization) {
        throw new AppError(404, "Organization not found");
    }

    const isPasswordValid = await organization.comparePassword(password);

    if (!isPasswordValid) {
        throw new AppError(400, "Invalid email or password");
    }

    const { accessToken } = await issueTokenPair(res, {
        id: organization._id,
        email: organization.email
    });

    sendSuccess(res, 200, "Organization logged in successfully", {
        accessToken
    });
})