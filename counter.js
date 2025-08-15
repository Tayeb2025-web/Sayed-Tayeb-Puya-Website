let zero = document.getElementById("zero") ;
let dec = document.getElementById("btn1") ;
let reset = document.getElementById("btn2") ;
let inc = document.getElementById("btn3") ;
let counter = 0;

dec.onclick = function () {
   counter -- ;
   zero.innerHTML = counter ;

}

reset.onclick = function () {
    counter = 0 ;
    zero.innerHTML = counter ;
}

inc.onclick = function () {
    counter ++ ; 
    zero.innerHTML = counter ;

}


   