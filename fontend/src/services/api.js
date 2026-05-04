const BASE_URL = "http://localhost:5000";

 const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const defaultHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  });

  if (!response.ok) {
    throw new Error("API Error");
  }
  
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/";
  }

  return response.json();
};

export default apiFetch;