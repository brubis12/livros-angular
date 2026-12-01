import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {
  livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'Use a Cabeça: Java',
      resumo: 'Use a Cabeça! Java é uma experiência completa de aprendizado em programação orientada a objetos (OO) e Java.',
      autores: ['Bert Bates', 'Kathy Sierra']
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'Java, como Programar',
      resumo: 'Milhões de alunos e profissionais aprenderam programação e desenvolvimento de software com os livros Deitel.',
      autores: ['Paul Deitel', 'Harvey Deitel']
    },
    {
      codigo: 3,
      codEditora: 3,
      titulo: 'Core Java for the Impatient',
      resumo: 'Leitores familiarizados com as versões anteriores do Java vão encontrar uma introdução às mudanças da linguagem.',
      autores: ['Cay Horstmann']
    }
  ];

  obterLivros() {
    return this.livros;
  }

  incluir(livro: Livro) {
    let maior = 0;
    for (let i = 0; i < this.livros.length; i++) {
      if (this.livros[i].codigo > maior) {
        maior = this.livros[i].codigo;
      }
    }
    livro.codigo = maior + 1;
    this.livros.push(livro);
  }

  excluir(codigo: number) {
    let indice = this.livros.findIndex(livro => livro.codigo == codigo);
    this.livros.splice(indice, 1);
  }
}
