const API_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, errorMessage) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  const data = await response.json();

  return data;
}

export function getCourses() {
  return request("/courses", "No se pudieron cargar los cursos.");
}

export function getCourseById(id) {
  return request(`/courses/${id}`, "No se pudo cargar el detalle del curso.");
}
