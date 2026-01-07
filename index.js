"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FilaPrioridade {
    filaMuitoBaixa;
    filaBaixa;
    filaNormal;
    filaAlta;
    filaMuitoAlta;
    capacidadeMaxima;
    constructor(capacidade) {
        this.capacidadeMaxima = capacidade;
        this.filaMuitoBaixa = [];
        this.filaBaixa = [];
        this.filaNormal = [];
        this.filaAlta = [];
        this.filaMuitoAlta = [];
    }
    tamanho() {
        return this.filaMuitoBaixa.length +
            this.filaBaixa.length +
            this.filaNormal.length +
            this.filaAlta.length +
            this.filaMuitoAlta.length;
    }
    estaVazia() {
        if (this.tamanho() == 0) {
            return true;
        }
        else {
            return false;
        }
    }
    estaCheia() {
        if (this.tamanho() == this.capacidadeMaxima) {
            return true;
        }
        else {
            return false;
        }
    }
    enfileirar(valor, prioridade) {
        if (this.estaCheia()) {
            console.log("Fila cheia!");
            return;
        }
        if (prioridade == 1) {
            this.filaMuitoBaixa.push(valor);
        }
        else if (prioridade == 2) {
            this.filaBaixa.push(valor);
        }
        else if (prioridade == 3) {
            this.filaNormal.push(valor);
        }
        else if (prioridade == 4) {
            this.filaAlta.push(valor);
        }
        else if (prioridade == 5) {
            this.filaMuitoAlta.push(valor);
        }
        else {
            console.log("Prioridade inválida!");
            return;
        }
        console.log(`Elemento ${valor} inserido com prioridade ${prioridade}`);
    }
    desenfileirar() {
        if (this.estaVazia()) {
            console.log("Fila vazia!");
            return;
        }
        if (this.filaMuitoAlta.length > 0) {
            console.log("Removido:", this.filaMuitoAlta.shift());
        }
        else if (this.filaAlta.length > 0) {
            console.log("Removido:", this.filaAlta.shift());
        }
        else if (this.filaNormal.length > 0) {
            console.log("Removido:", this.filaNormal.shift());
        }
        else if (this.filaBaixa.length > 0) {
            console.log("Removido:", this.filaBaixa.shift());
        }
        else {
            console.log("Removido:", this.filaMuitoBaixa.shift());
        }
    }
    proximo() {
        if (this.filaMuitoAlta.length > 0) {
            return this.filaMuitoAlta[0];
        }
        else if (this.filaAlta.length > 0) {
            return this.filaAlta[0];
        }
        else if (this.filaNormal.length > 0) {
            return this.filaNormal[0];
        }
        else if (this.filaBaixa.length > 0) {
            return this.filaBaixa[0];
        }
        else if (this.filaMuitoBaixa.length > 0) {
            return this.filaMuitoBaixa[0];
        }
        else {
            return null;
        }
    }
    limpar() {
        this.filaMuitoBaixa = [];
        this.filaBaixa = [];
        this.filaNormal = [];
        this.filaAlta = [];
        this.filaMuitoAlta = [];
    }
    mostrar() {
        console.log("Muito Alta:", this.filaMuitoAlta);
        console.log("Alta:", this.filaAlta);
        console.log("Normal:", this.filaNormal);
        console.log("Baixa:", this.filaBaixa);
        console.log("Muito Baixa:", this.filaMuitoBaixa);
    }
}
//testes
let fila = new FilaPrioridade(6);
fila.enfileirar(10, 3);
fila.enfileirar(20, 5);
fila.enfileirar(30, 1);
fila.enfileirar(40, 4);
fila.mostrar();
console.log("Próximo a sair:", fila.proximo());
fila.desenfileirar();
fila.desenfileirar();
fila.mostrar();
console.log("Tamanho:", fila.tamanho());
console.log("Fila vazia?", fila.estaVazia());
console.log("Fila cheia?", fila.estaCheia());
//# sourceMappingURL=index.js.map