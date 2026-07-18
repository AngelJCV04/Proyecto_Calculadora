const display = document.getElementById("display");

function agregar(valor){
    if(display.value === "0"){
         display.value = valor;
     }else{
         display.value += valor;
    }
}

function limpiar(){
      display.value = "0";
  }

function calcular(){
  try{
     display.value = eval(display.value);
     }catch{
     display.value = "Error";
      }
 }