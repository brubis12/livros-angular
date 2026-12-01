import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root'
})
export class ControleEditoraService {
  editoras: Array<Editora> = [
    { codEditora: 1, nome: 'Addison Wesley' },
    { codEditora: 2, nome: 'Pearson' },
    { codEditora: 3, nome: 'Alta Books' }
  ];

  getEditoras() {
    return this.editoras;
  }

  getNomeEditora(codEditora: number) {
    let lista = this.editoras.filter(editora => editora.codEditora == codEditora);
    return lista[0].nome;
  }
}
