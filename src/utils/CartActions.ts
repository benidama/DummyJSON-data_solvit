// src/utils/CartActions.ts
const API_URL = "https://dummyjson.com/carts";

export const getAllCarts = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

export const getCartById = async (id: number) => {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
};

export const getCartsByUser = async (userId: number) => {
  const response = await fetch(`${API_URL}/user/${userId}`);
  return response.json();
};

export const addCart = async (
  userId: number,
  products: { id: number; quantity: number }[]
) => {
  const response = await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, products }),
  });
  return response.json();
};

export const updateCart = async (
  id: number,
  products: { id: number; quantity: number }[],
  merge: boolean = false
) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ merge, products }),
  });
  return response.json();
};

export const deleteCart = async (id: number) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return response.json();
};
