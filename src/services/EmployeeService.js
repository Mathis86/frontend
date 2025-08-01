import axios from 'axios';

const BASE_URL_API = "http://localhost:8080/api/employees"

export const getAllEmployees = () => axios.get(BASE_URL_API);