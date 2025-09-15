export function validarIdentificacion(valor) {
  return /^[0-9]+$/.test(valor) && valor.trim() !== "";
}

export function validarTexto(valor) {
  return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor) && valor.trim() !== "";
}

export function validarTelefono(valor) {
  return /^[0-9]{10}$/.test(valor);
}

export function validarHabitacion(valor) {
  return /^[0-9]+[A-Za-z]$/.test(valor);
}

export function validarFechaIngreso(fecha) {
  if (!fecha) return false;
  const hoy = new Date();
  const fechaIng = new Date(fecha);
  hoy.setHours(0, 0, 0, 0);
  return fechaIng >= hoy;
}

export function validarFechaSalida(fechaIngreso, fechaSalida) {
  if (!fechaSalida) return false;
  const fIngreso = new Date(fechaIngreso);
  const fSalida = new Date(fechaSalida);
  return fSalida > fIngreso;
}

export function validarTipoSangre(valor) {
  return valor !== "";
}
