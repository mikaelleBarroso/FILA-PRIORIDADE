# Fila com Prioridades – TypeScript

Este projeto implementa um **Tipo Abstrato de Dados (TDA) Fila com Prioridades**, desenvolvido como atividade da disciplina de Estrutura de Dados, ministrada pelo professor Jivago.

A fila possui **cinco níveis de prioridade**, onde os elementos com prioridade mais alta são sempre atendidos primeiro, respeitando a ordem de chegada entre elementos de mesma prioridade.

## Classe Principal – FilaPrioridade

A classe `FilaPrioridade` gerencia cinco filas internas, uma para cada nível de prioridade:

1. Muito Baixa  
2. Baixa  
3. Normal  
4. Alta  
5. Muito Alta  

Principais características:
- Capacidade máxima definida no construtor
- Inserção respeitando a prioridade
- Remoção sempre pela maior prioridade disponível
- Estrutura simples, utilizando arrays
- Implementação didática conforme apresentado em sala de aula

## Exemplo de Testes

```ts
let fila: FilaPrioridade = new FilaPrioridade(6)

fila.enfileirar(10, 3)
fila.enfileirar(20, 5)
fila.enfileirar(30, 1)
fila.enfileirar(40, 4)

fila.mostrar()

console.log("Próximo a sair:", fila.proximo())

fila.desenfileirar()
fila.desenfileirar()

fila.mostrar()

console.log("Tamanho:", fila.tamanho())
console.log("Fila vazia?", fila.estaVazia())
console.log("Fila cheia?", fila.estaCheia())