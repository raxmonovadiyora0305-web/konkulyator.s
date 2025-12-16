let birinchiSon = ""
function hisobla(event, knopka) {
    let input = document.querySelector("input")
    let son = "0123456789"
    let amallar = "+-*/%"
    if (son.includes(knopka.innerText)) {
        birinchiSon += knopka.innerText
        console.log(birinchiSon);
        input.value = birinchiSon

    }
    else if(knopka.innerText == "C"){
        birinchiSon = ""
        input.value = birinchiSon
    }
    else if (amallar.includes(knopka.innerText)) {
        birinchiSon += knopka.innerText
        console.log(birinchiSon);
        input.value = birinchiSon
        console.log(birinchiSon);
    }
    else if(knopka,innerText = "= "){
        let natija = eval(birinchiSon)
        birinchiSon = ""
        input.value = natija
    }
    else{
        alert = "ERROR"
    }
}
