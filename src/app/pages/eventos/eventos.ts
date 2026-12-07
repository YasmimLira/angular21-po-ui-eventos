import { Component, OnInit, inject, ViewChild } from '@angular/core';
import {
  PoButtonModule,
  PoTableModule,
  PoModalModule,
  PoModalComponent,
  PoTableAction,
  PoCheckboxGroupOption,
} from '@po-ui/ng-components';
import { TabelaColuna } from '../../models/tabela-coluna';
import { Evento } from '../../models/evento';
import { EventoService } from '../../core/services/evento';
import { EventoForm } from '../../components/evento-form/evento-form';
import { PoFieldModule } from '@po-ui/ng-components';
import { FormsModule } from '@angular/forms';
import { CardIndicador } from '../../components/card-indicador/card-indicador';
import { literals } from '../../core/services/literals.service';

@Component({
  selector: 'app-eventos',
  imports: [
    PoButtonModule,
    PoTableModule,
    PoModalModule,
    PoFieldModule,
    FormsModule,
    EventoForm,
    CardIndicador,
  ],
  templateUrl: './eventos.html',
  styleUrl: './eventos.scss',
})
export class EventosComponent implements OnInit {
  private readonly eventoService = inject(EventoService);

  eventos: Evento[] = [];

  readonly colunas: TabelaColuna[] = [
    { property: 'id', label: literals.general.eventos.tabela.codigo },
    { property: 'nome', label: literals.general.eventos.tabela.nome },
    { property: 'categoria', label: literals.general.eventos.tabela.categoria },
    { property: 'data', label: literals.general.eventos.tabela.data },
    { property: 'status', label: literals.general.eventos.tabela.status },
  ];

  ngOnInit(): void {
    this.carregarEventos();
  }

  carregarEventos(): void {
    this.eventoService.listarEventos().subscribe({
      next: (dados) => {
        this.eventos = dados;
        this.filtrarEventos(this.categoriasSelecionadas);
      },
      error: (erro) => {
        console.error('Erro ao carregar eventos:', erro);
      },
    });
  }

  @ViewChild(PoModalComponent, { static: true })
  modal!: PoModalComponent;

  eventoSelecionado?: Evento;
  eventoParaEditar?: Evento;
  readonly literals = literals;

  visualizarEvento(evento: Evento): void {
    this.eventoSelecionado = evento;
    this.modal.open();
  }
  readonly acoes: PoTableAction[] = [
    {
      action: (evento: Evento) => this.visualizarEvento(evento),
      icon: 'po-icon-eye',
      label: literals.general.eventos.tabela.visualizar,
    },
    {
      action: (evento: Evento) => this.editarEvento(evento),
      icon: 'po-icon-edit',
      label: literals.general.eventos.tabela.editar,
    },
    {
      action: (evento: Evento) => this.excluirEvento(evento),
      icon: 'po-icon-delete',
      label: 'Excluir',
    },
  ];

  contarAtivos(): number {
    return this.eventos.filter((evento) => evento.status === 'Ativo').length;
  }

  contarFinalizados(): number {
    return this.eventos.filter((evento) => evento.status === 'Finalizado').length;
  }

  editarEvento(evento: Evento): void {
    this.eventoParaEditar = { ...evento };
  }

  aoSalvarEvento(): void {
    this.eventoParaEditar = undefined;
    this.carregarEventos();
  }

  excluirEvento(evento: Evento): void {
    const confirmar = window.confirm(`Deseja realmente excluir o evento "${evento.nome}"?`);

    if (!confirmar) {
      return;
    }

    this.eventoService.excluirEvento(evento.id).subscribe({
      next: () => {
        this.eventos = this.eventos.filter((item) => item.id !== evento.id);
        this.filtrarEventos(this.categoriasSelecionadas);

        console.log('Evento excluído com sucesso!');
      },
      error: (erro) => {
        console.error('Erro ao excluir evento:', erro);
      },
    });
  }

  eventosFiltrados: Evento[] = [];

  categoriasSelecionadas: string[] = [];

  readonly categoriasOptions: PoCheckboxGroupOption[] = [
    { value: 'Tecnologia', label: literals.general.eventos.filtros.tecnologia },
    { value: 'Cultura', label: literals.general.eventos.filtros.cultura },
    { value: 'Negócios', label: literals.general.eventos.filtros.negocios },
  ];

  filtrarEventos(categorias: string[]): void {
    this.categoriasSelecionadas = categorias;

    this.eventosFiltrados = this.eventos.filter((evento) => {
      return categorias.length === 0 || categorias.includes(evento.categoria);
    });
  }
}
