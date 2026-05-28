// 1. Criando um array com 5 notas
let notas = [6, 8, 7, 9, 10]; 
// 'notas' é um array que guarda cinco números, que representam as notas dos alunos.

// 2. Inicializando a variável soma
let soma = 0;
// 'soma' vai acumular o total das notas para depois calcular a média.

// 3. Somando todas as notas usando um loop 'for...of'
for (let nota of notas) {
    soma += nota; 
    // Para cada 'nota' dentro do array 'notas', adicionamos seu valor à variável 'soma'.
}

// 4. Calculando a média
let media = soma / notas.length;
// A média é o total da soma dividido pela quantidade de notas.
// 'notas.length' retorna o número de elementos no array.

// 5. Contador para verificar quantas notas são maiores que 7
let acimaDeSete = 0;

for (let nota of notas) {
    if (nota > 7) {
        acimaDeSete++; 
        // Se a nota for maior que 7, incrementamos o contador 'acimaDeSete' em 1.
    }
}

// 6. Exibindo os resultados no console
console.log("Média das notas:", media);
// Mostra a média calculada.

console.log("Quantidade de notas acima de 7:", acimaDeSete);
// Mostra quantas notas são maiores que 7.