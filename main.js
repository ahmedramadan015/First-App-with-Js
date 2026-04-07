

let cartona = "";

for (let i = 0; i < 50;i++){
    if (i % 2 == 0){
        cartona += '<h1 class="dark"> Route</h1>'
    }
     cartona += '<h1 class="light"> Route</h1>'
}


document.querySelector(".parent").innerHTML = cartona;

