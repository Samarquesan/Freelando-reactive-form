import { Validators } from "@angular/forms";
import { FormConfig } from "../../shared/models/form-config.interface";
import { cpfValidator } from "../../shared/validators/cpf.validator";
import { emailExistenteValidator } from "../../shared/validators/emailExixtente.validator";

export function getDadosPessoaisConfig(emailService:  any): FormConfig {
  return {
    title: 'Cre seu csadastro',
    description: 'crie seu perfil gratuitamente para trabalhar com os melhores freelancers.',
    fields: [
      {
        label: 'Nome completo',
        formControlName: 'nomeCompleto',
        type: 'text',
        required: true,
        placeholder: "Digite nome completo",
        errorMessages: { required: 'Nome completo é obrigatório.' },
        validators: [Validators.required],
        width: 'full'
      },
      {
        label: 'CPF',
        formControlName: 'cpf',
        type: 'text',
        required: true,
        placeholder: "Digite o CPF",
        errorMessages: {
          required: 'CPF é obrigatório.',
          cpfInvalido: 'CPF inválido.'
        },
        validators: [Validators.required, cpfValidator],
        width: 'full'
      },
      {
        label: 'Estado',
        formControlName: 'estado',
        type: 'select',
        required: true,
        placeholder: "Selecione",
        errorMessages: { required: 'Estado é obrigatório.' },
        validators: [Validators.required],
        width: 'half'
      },
      {
        label: 'Cidade',
        formControlName: 'cidade',
        type: 'select',
        required: true,
        placeholder: "Selecione",
        errorMessages: { required: 'Cidade é obrigatória.' },
        validators: [Validators.required],
        width: 'half'
      },
      {
        label: 'E-mail',
        formControlName: 'email',
        type: 'text',
        required: true,
        placeholder: "Digite seu e-mail",
        errorMessages: { required: 'E-mail é obrigatório.',
          emailExistente: 'E-mail já cadastrado.',
          email: 'E-mail inválido.',
         },
        validators: [Validators.required],
        asyncValidators:[emailExistenteValidator(emailService)],
        width: 'full'
      },
      {
        label: 'Senha',
        formControlName: 'senha',
        type: 'password',
        required: true,
        placeholder: "Digite senha",
        errorMessages: { required: 'Senha é obrigatória.',
          minLength:  'Senha deve ter no pelo menos 6 caracteres.'
         },
        validators: [Validators.required, Validators.minLength(6)],
        width: 'half'
      },
      {
        label: 'Repita a senha',
        formControlName: 'confirmaSenha',
        type: 'password',
        required: true,
        placeholder: "Digit a confirmação",
        errorMessages: { required: 'Confirmação de senha é obrigatória.',
          minLength:  'Senha deve ter no pelo menos 6 caracteres.'
         },
        validators: [Validators.required, Validators.minLength(6)],
        width: 'half'
      },

    ]
  }
}
