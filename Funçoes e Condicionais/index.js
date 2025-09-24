// 1) Soma
const soma = (a, b) => a + b;

// 2) Subtrai
const subtrai = (a, b) => a - b;

// 3) Multiplica
const multiplica = (a, b) => a * b;

// 4) Divide
const divide = (a, b) => {
  if (b === 0) return "Erro: divisão por zero";
  return a / b;
};

// 5) MostraResultado
const mostraResultado = (num1, num2) => {
  console.log(`Soma entre ${num1} e ${num2}`, soma(num1, num2));
  console.log(`Subtração entre ${num1} e ${num2}`, subtrai(num1, num2));
  console.log(`Multiplicação entre ${num1} e ${num2}`, multiplica(num1, num2));
  console.log(`Divisão entre ${num1} e ${num2}`, divide(num1, num2));
};

// Chamada de teste
mostraResultado(10, 5);

