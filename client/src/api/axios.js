import axios from "axios";

const apiClient = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    timeout:5000,
    headers:{
        "Content-Type": "application/json",
    },
})

apiClient.interceptors.request.use(
       (config) =>{
        const token = localStorage.getItem("accessToken");

          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
          return config;
       },
         (error) => {
          // Request bhejne se pehle koi setup error aaye toh aage pass karo
          return Promise.reject(error);
       }
)

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
  
    if (error.response?.status === 401) {

      localStorage.removeItem('accessToken'); 
      
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    
    return Promise.reject(error);
  }
);

export default apiClient