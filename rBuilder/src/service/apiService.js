import axiosService from "../api/axiosService";

// Artworks : called by Home, Shop, ProductDetails, Cart/Wishlist pages
export const getAllArtworksApi = async () => {
    return await axiosService("GET", "/artworks", {})
}
export const getArtworkApi = async (id) => {
    return await axiosService("GET", `/artworks/${id}`, {})
}

// Artists : called by ProductDetails and About page
export const getAllArtistsApi = async () => {
    return await axiosService("GET", "/artists", {})
}

// Auth : called by Login / Register page
export const registerApi = async (userDetails) => {
    return await axiosService("POST", "/users", userDetails)
}
export const findUserByEmailApi = async (email) => {
    return await axiosService("GET", `/users?email=${encodeURIComponent(email)}`, {})
}

// Orders : called by Checkout page
export const placeOrderApi = async (order) => {
    return await axiosService("POST", "/orders", order)
}
