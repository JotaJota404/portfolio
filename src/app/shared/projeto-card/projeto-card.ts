import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-projeto-card',
  imports: [],
  templateUrl: './projeto-card.html',
  styleUrl: './projeto-card.scss',
})
export class ProjetoCard {
  @Input() projeto!:{
    titulo: string,
    descricao: string,
    imagemUrl: string,
    repoUrl: string
  }
};
