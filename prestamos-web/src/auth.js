export function guardarSesion(usuario) {
  sessionStorage.setItem("sesion", JSON.stringify(usuario));
}

export function obtenerSesion() {
  try {
    return JSON.parse(sessionStorage.getItem("sesion"));
  } catch {
    return null;
  }
}

export function cerrarSesion() {
  sessionStorage.removeItem("sesion");
}
