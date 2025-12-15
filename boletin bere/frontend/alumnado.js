document.addEventListener("DOMContentLoaded", async () => {
    // 1. Cargar lista de Alumnos
    const selectAlumno = document.getElementById("selectAlumno");
    selectAlumno.innerHTML = '<option value="">Buscar alumno por nombre...</option>'; // Limpiar inicio

    try {
        const resAlumnos = await fetch("http://localhost:3000/alumnos");
        const alumnos = await resAlumnos.json();

        alumnos.forEach(a => {
            const opt = document.createElement("option");
            opt.value = a.id;
            // Mostramos APELLIDO, Nombre para que sea más fácil buscar
            opt.textContent = `${a.apellido}, ${a.nombre} (${a.division || 'S/D'})`;
            selectAlumno.appendChild(opt);
        });

        // --- AQUÍ ACTIVAMOS EL BUSCADOR INTELIGENTE ---
        // Usamos jQuery ($) porque Select2 lo requiere
        $('#selectAlumno').select2({
            placeholder: "Escribí el nombre del alumno...",
            allowClear: true
        });

    } catch(e) { console.error("Error cargando alumnos", e); }

    // 2. Cargar lista de Materias
    const selectMateria = document.getElementById("selectMateria");
    try {
        const resMaterias = await fetch("http://localhost:3000/materias");
        const materias = await resMaterias.json();
        materias.forEach(m => {
            const opt = document.createElement("option");
            opt.value = m.id;
            opt.textContent = m.nombre;
            selectMateria.appendChild(opt);
        });
    } catch(e) { console.error("Error cargando materias"); }
});

// 3. Función Guardar Nota (Igual que antes)
async function guardarNota() {
    // Nota: Con Select2, .value sigue funcionando igual
    const id_usuario = document.getElementById("selectAlumno").value; // O $('#selectAlumno').val();
    const id_materia = document.getElementById("selectMateria").value;
    const tipo_nota = document.getElementById("selectTipo").value;
    const nota = document.getElementById("inputNota").value;

    if (!id_usuario || !id_materia || !tipo_nota || !nota) {
        alert("Por favor completá todos los datos.");
        return;
    }

    if (nota < 1 || nota > 10) {
        alert("La nota debe ser entre 1 y 10.");
        return;
    }

    const datos = { id_usuario, id_materia, tipo_nota, nota };

    try {
        const res = await fetch("http://localhost:3000/notas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });

        if (res.ok) {
            alert("Nota guardada correctamente para el alumno.");
            document.getElementById("inputNota").value = ""; 
        } else {
            alert("Error al guardar la nota");
        }
    } catch (error) {
        console.error(error);
        alert("Error de conexión");
    }
}