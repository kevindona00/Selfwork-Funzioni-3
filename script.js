function calcolaCifreMatematico(numero){
    console.log( " input: " + numero);
    if (numero > 9999) {
        console.log("Numero troppo grande");
    }
else if (numero < 10) {
        console.log("output: 1 cifra");
    }
    else if (numero < 100) {
        console.log("output: 2 cifre");
    }
    else if (numero < 1000) {
        console.log("output: 3 cifre");
    }
    else {
        console.log("output: 4 cifre");
    }
}


calcolaCifreMatematico(9);    
calcolaCifreMatematico(57);   
calcolaCifreMatematico(345);   
calcolaCifreMatematico(8999);  
calcolaCifreMatematico(15000);