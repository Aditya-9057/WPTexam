import axios from 'axios'
const API_URL = "http://localhost:1234"

export const getLaptops = () => axios.get(`${API_URL}/laptops`).then(r => r.data)

export const createLaptop = (laptop) => axios.post(`${API_URL}/laptops`, laptop).then(r => r.data)

export const deleteLaptop = (id) => axios.delete(`${API_URL}/laptops/${id}`).then(r => r.data)
