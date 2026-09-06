const API_BASE_URL = "http://localhost:5000/api";

export const getToken = () => {
  return localStorage.getItem(
    "campushub_token"
  );
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(
    "campushub_user"
  );

  try {
    return user
      ? JSON.parse(user)
      : null;
  } catch {
    return null;
  }
};

export const apiRequest = async (
  endpoint,
  options = {}
) => {

  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  if (token) {
    headers.Authorization =
      `Bearer ${token}`;
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers
    }
  );

  let data;

  try {
    data = await response.json();
  } catch {
    data = {};
  }


  // Automatically remove invalid login session
  if (response.status === 401) {

    localStorage.removeItem(
      "campushub_token"
    );

    localStorage.removeItem(
      "campushub_user"
    );
  }


  if (!response.ok) {

    throw new Error(
      data.message ||
      "Something went wrong"
    );

  }


  return data;

};