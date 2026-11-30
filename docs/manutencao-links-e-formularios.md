# Manutenção — Links (artigos) e formulários

## Links e artigos científicos
Arquivo único: `src/data/links.ts` (array `LINKS`). A página `/links` só lê esse arquivo.

Campos obrigatórios: `id` (único), `group` (`revistas` | `legislacao` | `instituicoes`), `title`, `url`, `order`, `active`.
Opcionais (preencher só quando conhecidos): `authors`, `journal`, `publishedAt`, `doi`, `summary`.

- Adicionar: inclua um novo objeto em `LINKS` com `active: true`.
- Editar: altere os campos do objeto correspondente (mantenha o `id`).
- Desativar: `active: false` (o registro continua no arquivo, oculto no site).
- Reordenar: ajuste `order` (menor aparece primeiro dentro do grupo).

Exemplo (artigo existente):
```ts
{
  id: "daratumumab-interference",
  group: "revistas",
  title: "Resolving the daratumumab interference with blood compatibility testing",
  url: "https://onlinelibrary.wiley.com/doi/10.1111/trf.13069",
  doi: "10.1111/trf.13069",
  order: 50,
  active: true,
}
```

## Formulários
| Formulário | Página | Identificador (`form`) | Campos enviados |
|---|---|---|---|
| Contato | `src/routes/contato.tsx` | `contato` | name, institution, email, subject, message |
| Cotação | `src/routes/cotacao.tsx` | `cotacao` | institution, contact, email, phone, city, notes, items[{id,name,sku}] |
| Cronograma de hemácias-teste | `src/routes/cronograma-hemacias-teste.tsx` | `cronograma-hemacias-teste` | name, institution, email, phone, notes |

- Validação e envio: `src/lib/forms.ts` (`validateFields`, `preparePayload`, `submitForm`).
- Estados e mensagens: `src/components/ui/FormStatus.tsx` (`useFormSubmission`, `FormStatus`).
- Campos com erro: `src/components/ui/Field.tsx` (prop `error`, `aria-invalid`, `aria-describedby`).

Regras: obrigatórios conforme cada página; e-mail com formato válido; telefone com 10–13 dígitos; limites de caracteres por campo; mensagens em português.

Envio: `POST` JSON `{ form, submittedAt, data }` para `VITE_FORMS_ENDPOINT`.
- Sem `VITE_FORMS_ENDPOINT`: nada é transmitido, os dados ficam no formulário e aparece a mensagem de indisponibilidade com o telefone (31) 3488-1871.
- Resposta HTTP 2xx: "Solicitação recebida." e campos limpos.
- Falha ou rede: mesma mensagem de indisponibilidade, dados preservados.
- Botão desabilitado durante o processamento.

### Para ativar o recebimento real (na implantação)
1. Criar um serviço receptor (qualquer provedor) que aceite o JSON acima.
2. No receptor: validar os dados novamente, aplicar proteção contra spam (ex.: captcha/limite de taxa) e definir os e-mails destinatários reais.
3. Definir `VITE_FORMS_ENDPOINT` no ambiente de build e publicar.
4. Testar os três formulários de ponta a ponta antes de considerá-los operacionais.
