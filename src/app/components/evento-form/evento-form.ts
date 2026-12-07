import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PoButtonModule, PoFieldModule } from '@po-ui/ng-components';
import { Evento } from '../../models/evento';
import { EventoService } from '../../core/services/evento';

@Component({
  selector: 'app-evento-form',
  imports: [ReactiveFormsModule, PoButtonModule, PoFieldModule],
  templateUrl: './evento-form.html',
  styleUrl: './evento-form.scss',
})
export class EventoForm {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly eventoService = inject(EventoService);

  @Output() eventoSalvo = new EventEmitter<void>();

  private eventoEmEdicao?: Evento;

  @Input()
  set eventoParaEditar(evento: Evento | undefined) {
    this.eventoEmEdicao = evento;

    if (evento) {
      this.formulario.patchValue(evento);
    } else {
      this.limparFormulario();
    }
  }

  formulario = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    categoria: ['', Validators.required],
    data: ['', Validators.required],
    status: this.fb.control<Evento['status']>('Ativo', Validators.required),
  });

  salvar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const dados = this.formulario.getRawValue();

    const requisicao = this.eventoEmEdicao
      ? this.eventoService.atualizarEvento({
          ...dados,
          id: this.eventoEmEdicao.id,
        })
      : this.eventoService.cadastrarEvento(dados);

    requisicao.subscribe({
      next: () => {
        this.limparFormulario();
        this.eventoSalvo.emit();
      },
      error: (erro) => {
        console.error('Erro ao salvar evento:', erro);
      },
    });
  }

  private limparFormulario(): void {
    this.formulario.reset({
      nome: '',
      categoria: '',
      data: '',
      status: 'Ativo',
    });

    this.eventoEmEdicao = undefined;
  }

  readonly categorias = [
    { label: 'Tecnologia', value: 'Tecnologia' },
    { label: 'Cultura', value: 'Cultura' },
    { label: 'Negócios', value: 'Negócios' },
  ];

  readonly statusOptions = [
    { label: 'Ativo', value: 'Ativo' },
    { label: 'Finalizado', value: 'Finalizado' },
    { label: 'Cancelado', value: 'Cancelado' },
  ];
}
