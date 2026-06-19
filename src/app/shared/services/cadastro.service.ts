import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Habilidade } from '../models/habilidade.interface';
import { Idioma } from '../models/idioma.interface';

interface CadastroData {
  foto?: string | ArrayBuffer | null;
  resumo?: string;
  habilidadesSelecionadas?: Array<Habilidade>;
  idiomas?: Array<Idioma>;
  portifolio?: string;
  linkedin?: string;
  areaAtuacao?: string;
  nivelExperienca?: string;
  nomeCompleto?: string;
  estado?: string;
  cidade?: string;
  email?: string;
  senha?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CadastroService {

  private casdastroDataSubject = new BehaviorSubject<CadastroData>({});

  cadastroData$ = this.casdastroDataSubject.asObservable();

  constructor() {

    const savedData = localStorage.getItem('cadastroData');

    if(savedData) {
      this.casdastroDataSubject.next(JSON.parse(savedData));
    }
  }

  updateCadastroData(data: Partial<CadastroData>): void {

      const currentData = this.casdastroDataSubject.value;
      const updatedData = {...currentData, ...data};
      this.casdastroDataSubject.next(updatedData);

      localStorage.setItem('cadastroData', JSON.stringify(updatedData));
  }

  getCadastroData(): CadastroData {
    return this.casdastroDataSubject.value;
  }
}
