    // Porción para solicitar  3 números
    let num1 = parseFloat(prompt("Ingresa el primer número:"));
    let num2 = parseFloat(prompt("Ingresa el segundo número:"));
    let num3 = parseFloat(prompt("Ingresa el tercer número:"));

    // REvisión los números ingresados
    console.log("Números ingresados:", num1, num2, num3);

    // Verificación de igualdad
    if ((num1 === num2 && num2 === num3) && (num1 === num2 || num2 === num3)){
      console.log("Hay números repetidos.");
      document.getElementById("resultado").innerText = "Hay números repetidos.";
    } else {
      // Ordenar de mayor a menor
      let mayorAMenor = [num1, num2, num3].sort((a, b) => b - a);
      let menorAMayor = [...mayorAMenor].reverse();

      console.log("Ordenados de mayor a menor:", ...mayorAMenor);
      console.log("Ordenados de menor a mayor:", ...menorAMayor);

      document.getElementById("resultado").innerHTML = `
        <p>Ordenados de mayor a menor: ${mayorAMenor.join(", ")}</p>
        <p>Ordenados de menor a mayor: ${menorAMayor.join(", ")}</p>
      `;
    }
