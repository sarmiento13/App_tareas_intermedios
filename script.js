const input=document.querySelector('#input[type="text"]');
const userInput=document.querySelector('#inputUsuario');
const lista=document.querySelector('.lista-tareas');
userInput.addEventListener('submit',()=>{
  event.preventDefault();
});

let agregaTarea=()=>{
    let newValue=input.value

lista.innerHTML+=`
  <div class="contenedor-tarea" id="1">
      <label>
          <input type="checkbox">
          Tarea 1
      </label>
      <img src="./assets/tacho.png" alt="eliminar" class="btnEliminar">
  </div>    
  `
  input.value="";
}
