// Añadir dos elementos `<li>` a un `<ul>` (Desde JS), y unirlos al DOM de tu página HTML
document.querySelector("button#lista").addEventListener("click", () => {
    let lista = document.getElementById("lista"); 
    lista.innerHTML = ""; 

    let li1 = document.createElement("li"); 
    const contenido1 = document.createTextNode("Elemento 1"); 
    li1.appendChild(contenido1); 
    lista.appendChild(li1); 

    let li2 = document.createElement("li");  
    const contenido2 = document.createTextNode("Elemento 2"); 
    li2.appendChild(contenido2); 
    lista.appendChild(li2);

}); 

// Nota (ejercicio avanzado): pensar el caso de añadir datos de un array de tareas de tamaño indeterminado (los datos ya están dentro del array)
const tareas = ["comprar","barrer","alimentar gato","colada"]; 

document.querySelector("button#tareas").addEventListener("click", () => {
    let htmlFinal = ""; 
    let listaTareas = document.getElementById("listaTareas"); 
    

    for (let tarea of tareas) {
        htmlFinal += `<li> ${tarea} </li>`; 
    }
    listaTareas.innerHTML = htmlFinal; 
});