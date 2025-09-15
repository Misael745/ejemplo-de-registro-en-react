import React, { useState } from "react";
import "./App.css";

const validarIdentificacion = (valor) => /^\d+$/.test(valor);
const validarTexto = (valor) => /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor);
const validarTelefono = (valor) => /^\d{10}$/.test(valor);
const validarHabitacion = (valor) => /^\d+[a-zA-Z]?$/.test(valor);
const validarFechaIngreso = (valor) => {
  if (!valor) return false;
  const hoy = new Date();
  const fechaIngreso = new Date(valor);
  return fechaIngreso >= hoy;
};
const validarFechaSalida = (ingreso, salida) => {
  if (!ingreso || !salida) return false;
  const fechaIngreso = new Date(ingreso);
  const fechaSalida = new Date(salida);
  return fechaSalida > fechaIngreso;
};
const validarTipoSangre = (valor) => valor !== "";

function App() {
  const [form, setForm] = useState({
    identificacion: "",
    nombre: "",
    apellidos: "",
    telefono: "",
    habitacion: "",
    fechaIngreso: "",
    fechaSalida: "",
    tipoSangre: "",
  });

  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validarFormulario = () => {
    let nuevosErrores = {};

    if (!validarIdentificacion(form.identificacion)) {
      nuevosErrores.identificacion = "La identificación debe contener solo números.";
    }
    if (!validarTexto(form.nombre)) {
      nuevosErrores.nombre = "El nombre solo debe contener letras.";
    }
    if (!validarTexto(form.apellidos)) {
      nuevosErrores.apellidos = "Los apellidos solo deben contener letras.";
    }
    if (!validarTelefono(form.telefono)) {
      nuevosErrores.telefono = "El teléfono debe tener exactamente 10 números.";
    }
    if (!validarHabitacion(form.habitacion)) {
      nuevosErrores.habitacion = "La habitación debe ser número + letra (ej. 101A).";
    }
    if (!validarFechaIngreso(form.fechaIngreso)) {
      nuevosErrores.fechaIngreso = "La fecha de ingreso no puede ser menor a hoy.";
    }
    if (!validarFechaSalida(form.fechaIngreso, form.fechaSalida)) {
      nuevosErrores.fechaSalida =
        "La fecha de salida es obligatoria y debe ser después de la de ingreso.";
    }
    if (!validarTipoSangre(form.tipoSangre)) {
      nuevosErrores.tipoSangre = "Debe seleccionar un tipo de sangre.";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleRegistrar = () => {
    if (validarFormulario()) {
      alert("Registro exitoso ✅");
    } else {
      alert("Por favor corrige los errores ❌");
    }
  };

  const handleCancelar = () => {
    alert("Registro cancelado 🚫");
    setForm({
      identificacion: "",
      nombre: "",
      apellidos: "",
      telefono: "",
      habitacion: "",
      fechaIngreso: "",
      fechaSalida: "",
      tipoSangre: "",
    });
    setErrores({});
  };

  return (
    <div className="contenedor">
      <h2>REGISTRO HOTEL</h2>

      <div className="form-grupo">
        <label>Identificación</label>
        <input
          type="text"
          name="identificacion"
          value={form.identificacion}
          onChange={handleChange}
        />
        {errores.identificacion && <p className="error">{errores.identificacion}</p>}
      </div>

      <div className="form-grupo">
        <label>Nombres</label>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
        />
        {errores.nombre && <p className="error">{errores.nombre}</p>}
      </div>

      <div className="form-grupo">
        <label>Apellidos</label>
        <input
          type="text"
          name="apellidos"
          value={form.apellidos}
          onChange={handleChange}
        />
        {errores.apellidos && <p className="error">{errores.apellidos}</p>}
      </div>

      <div className="form-grupo">
        <label>Teléfono</label>
        <input
          type="text"
          name="telefono"
          value={form.telefono}
          onChange={handleChange}
        />
        {errores.telefono && <p className="error">{errores.telefono}</p>}
      </div>

      <div className="form-grupo">
        <label>Habitación</label>
        <input
          type="text"
          name="habitacion"
          value={form.habitacion}
          onChange={handleChange}
        />
        {errores.habitacion && <p className="error">{errores.habitacion}</p>}
      </div>

      <div className="form-grupo">
        <label>R.H:</label>
        <div className="custom-select">
          <select name="tipoSangre" value={form.tipoSangre} onChange={handleChange}>
            <option value="">Seleccione...</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
        </div>
        {errores.tipoSangre && <p className="error">{errores.tipoSangre}</p>}
      </div>

      <div className="fechas">
        <div className="form-grupo">
          <label>Fecha Ingreso:</label>
          <div className="custom-date">
            <input
              type="date"
              name="fechaIngreso"
              value={form.fechaIngreso}
              onChange={handleChange}
            />
          </div>
          {errores.fechaIngreso && <p className="error">{errores.fechaIngreso}</p>}
        </div>
        
        <div className="form-grupo">
          <label>Fecha Salida:</label>
          <div className="custom-date">
            <input
              type="date"
              name="fechaSalida"
              value={form.fechaSalida}
              onChange={handleChange}
            />
          </div>
          {errores.fechaSalida && <p className="error">{errores.fechaSalida}</p>}
        </div>
      </div>

      <div className="botones">
        <button className="btn-registrar" onClick={handleRegistrar}>
          Registrar
        </button>
        <button className="btn-cancelar" onClick={handleCancelar}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

export default App;