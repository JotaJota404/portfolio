import { Component } from '@angular/core';
import { ProjetoCard } from '../../shared/projeto-card/projeto-card';
@Component({
  selector: 'app-projetos',
  imports: [ProjetoCard],
  templateUrl: './projetos.html',
  styleUrl: './projetos.scss',
})
export class Projetos {
  projetos = [{
    titulo: 'Portfolio',
    descricao: 'Um portfolio feito com Angular',
    imagemUrl: '/src/assets/portfolio.png',
    repoUrl: 'https://github.com/JotaJota404/portfolio'
  }]

}
