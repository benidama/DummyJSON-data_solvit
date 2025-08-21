/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {string} category
 * @property {number} price
 * @property {number} discountPercentage
 * @property {number} rating
 * @property {number} stock
 * @property {string[]} tags
 * @property {string} [brand]
 * @property {string} sku
 * @property {number} weight
 * @property {Object} dimensions
 * @property {number} dimensions.width
 * @property {number} dimensions.height
 * @property {number} dimensions.depth
 * @property {string} warrantyInformation
 * @property {string} shippingInformation
 * @property {string} availabilityStatus
 * @property {Review[]} reviews
 * @property {string} returnPolicy
 * @property {number} minimumOrderQuantity
 * @property {Object} meta
 * @property {string} meta.createdAt
 * @property {string} meta.updatedAt
 * @property {string} meta.barcode
 * @property {string} meta.qrCode
 * @property {string[]} images
 * @property {string} thumbnail
 */

/**
 * @typedef {Object} Review
 * @property {number} rating
 * @property {string} comment
 * @property {string} date
 * @property {string} reviewerName
 * @property {string} reviewerEmail
 */

/**
 * @typedef {Object} ProductsResponse
 * @property {Product[]} products
 * @property {number} total
 * @property {number} skip
 * @property {number} limit
 */

/**
 * @typedef {Object} Category
 * @property {string} slug
 * @property {string} name
 * @property {string} url
 */

/**
 * @typedef {Object} ApiError
 * @property {string} message
 * @property {number} [status]
 */

export default {};
