import organizationModel from "../models/organization.model.js";


/**
 * @name createOrganization
 * @description Creates a new organization in the database.
 * @param {Object} OrganizationData - The data for the new organization.
 * @throws {Error} If there is an issue creating the organization.
 * @returns {Promise<Object>} The created organization document.
 */
export async function createOrganization({
    name,
    email,
    password,
    address,
    gst
}) {
    const organization = new organizationModel({
        name,
        email,
        password,
        address,
        gst
    });

    return await organization.save();
}


/**
 * @function
 * @name getOrganizationById
 * @description Retrieves an organization from the database by its ID.
 * @param {string} id - The ID of the organization.
 * @throws {Error} If there is an issue retrieving the organization.
 * @returns {Promise<Object|null>} The organization document, or null if not found.
 */
export async function getOrganizationById(id) {
    return await organizationModel.findById(id);
}


/**
 * @function
 * @name getOrganizationByEmail
 * @description Retrieves an organization from the database by its email.
 * @param {string} email - The email of the organization.
 * @throws {Error} If there is an issue retrieving the organization.
 * @returns {Promise<Object|null>} The organization document, or null if not found.
 */
export async function getOrganizationByEmail(email) {
    return await organizationModel.findOne({ email });
}


/**
 * @name findOrganizationByEmailWithPassword
 * @description Retrieves an organization with its password from the database by its email.
 * @param {string} email - The email of the organization.
 * @throws {Error} If there is an issue retrieving the organization.
 * @returns {Promise<Object|null>} The organization document, or null if not found.
 */
export async function findOrganizationByEmailWithPassword(email) {
    return await organizationModel.findOne({ email }).select("+password");
}


/**
 * @name findOrganizationByIdWithRefreshToken
 * @description Retrieves an organization with its refreshToken from the database by its ID.
 * @param {string} id - The ID of the organization.
 * @throws {Error} If there is an issue retrieving the organization.
 * @returns {Promise<Object|null>} The organization document, or null if not found.
 */
export async function findOrganizationByIdWithRefreshToken(id) {
    return await organizationModel.findOne({ _id: id }).select("+refreshToken");
}

/**
 * @name findOrganizationByEmailWithRefreshToken
 * @description Retrieves an organization with its refreshToken from the database by its email.
 * @param {string} email - The email of the organization.
 * @throws {Error} If there is an issue retrieving the organization.
 * @returns {Promise<Object|null>} The organization document, or null if not found.
 */
export async function findOrganizationByEmailWithRefreshToken(email) {
    return await organizationModel.findOne({ email }).select("+refreshToken");
}

/**
 * @name updateOrganizationRefreshToken
 * @description Updates the refresh token for an organization in the database.
 * @param {string} id - The ID of the organization.
 * @param {string} refreshToken - The new refresh token.
 * @throws {Error} If there is an issue updating the organization.
 * @returns {Promise<Object|null>} The updated organization document, or null if not found.
 */
export async function updateOrganizationRefreshToken(id, refreshToken) {
    return await organizationModel.findByIdAndUpdate(
        id,
        { refreshToken },
        { new: true }
    );
}