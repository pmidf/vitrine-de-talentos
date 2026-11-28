# Vitrine de Talentos

**Vitrine de Talentos** é uma plataforma desenvolvida em Next.js e Supabase projetada para gerenciamento e exibição de talentos do PMI Student Club, contando com um painel administrativo completo e sincronização automática de usuários com o banco PostgreSQL.

---

## Tecnologias Utilizadas

- **Front-end:** Next.js (React / TypeScript), Tailwind CSS
- **Back-end & Banco de Dados:** Supabase (PostgreSQL)
- **Autenticação:** Supabase Auth
- **Ferramentas de Desenvolvimento:** Docker, Supabase CLI

---

## Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 22.13 ou superior, exigida pelos clientes atuais do Supabase e pelas ferramentas de teste)
- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/) (necessário para rodar o ambiente local do Supabase)

---

## Passo a Passo para Execução Local

### 1. Clonar o Repositório

```bash
git clone https://github.com/pmidf/vitrine-de-talentos.git
cd vitrine-de-talentos
git config core.hooksPath .github/hooks
```

O último comando ativa o validador de mensagens de commit (veja `docs/CONTRIBUICAO.md`).

---

### 2. Rodar o Front-end

O front-end fica na pasta `frontend/`. Todos os comandos abaixo são executados **dentro dela**:

```bash
cd frontend
npm install
npm run dev
```

Abra [http://localhost:3000/voluntarios](http://localhost:3000/voluntarios) no navegador.

A galeria e o cadastro leem o banco, então antes configure as variáveis (passo 3) e suba o Supabase local (veja "Configuração do Banco de Dados").

Outros comandos úteis (também dentro de `frontend/`):

| Comando | O que faz |
|---|---|
| `npm test` | Roda os testes |
| `npm run lint` | Verifica o padrão do código |
| `npm run build` | Gera a versão de produção (bom para conferir antes do PR) |

---

### 3. Configurar as Variáveis de Ambiente

Crie o arquivo `frontend/.env.local` a partir do exemplo (rode na raiz do repositório):

```bash
cp .env.example frontend/.env.local
```

E preencha com as credenciais do ambiente (no local, os valores aparecem em `npx supabase status`):

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_aqui
SUPABASE_serviceRoleKey=sua_chave_service_role_aqui
STORAGE_bucketFotos=fotos-perfil
```

O que cada uma faz e quais são secretas: veja [docs/VARIAVEIS.md](docs/VARIAVEIS.md).

*Nota: o `.env.local` está no `.gitignore` e jamais deve ser versionado.*

---

## Configuração do Banco de Dados (Supabase)
O projeto utiliza um fluxo de migrations automatizado do Supabase para manter o schema, as funções e as triggers sincronizados em todos os ambientes.

### 1. Ambiente Local (Desenvolvimento)
Para rodar o banco de dados PostgreSQL localmente via Docker:
1. Certifique-se de que o Docker está aberto na sua máquina.
2. Inicie o Supabase local:
   ```bash
   npx supabase start
   ```
Após a inicialização, o terminal exibirá os endpoints do banco e a URL do **Supabase Studio local** (`http://127.0.0.1:54323`).

3. Para resetar o banco local do zero e aplicar todas as migrations da pasta (`supabase/migrations`) em ordem cronológica e dados de teste (`supabase/seed.sql`):

   ```bash
   npx supabase db reset
   ```

4. Para a criação de novas migrations:

   ```bash
   npx supabase migration new nome_da_migration
   ```
Um novo arquivo com o padrão de nome `YYYYMMDDHHMMSS_nome_da_sua_alteracao.sql` será gerado automaticamente dentro da pasta `supabase/migrations/`. Insira o código SQL desejado nesse arquivo. Exemplos:
`20261016230132_criar_tabela_tb_admin`
`20261016230407_criar_triggers_tb_admin`

- Caso deseje desfazer a última migration, exclua o arquivo `.sql` correspondente da pasta `supabase/migrations/` e execute o comando de reset para alinhar o banco local ao estado das migrations restantes:
   ```bash
   npx supabase db reset
   ```
- Para ver o status do banco local, as urls do studio local e as portas do PostgreSQL:
   ```bash
   npx supabase status
   ```

### 2. Ambiente de Produção (Nuvem)
Após validar todas as novas alterações de schema (migrations) e triggers localmente, aplique as alterações no banco oficial do Supabase em produção:
1. Faça o login na CLI do Supabase (caso ainda não esteja logado):
   ```bash
   npx supabase login
   ```
2. Vincule o seu projeto local ao projeto da nuvem:
   ```bash
   npx supabase link --project-ref seu-project-ref-aqui
   ```
3. Confira o que vai ser aplicado e só então aplique. **Atenção:** na Supabase CLI 3.x, sem `--remote` os comandos agem no banco **local**.
   ```bash
   npx supabase migration list --remote      # o que já está em produção
   npx supabase db push --remote --dry-run   # simula, sem aplicar
   npx supabase db push --remote             # aplica
   ```
*Nota: Somente envie alterações quando o ambiente já tiver sido testado e documentado, assim como relatado para os demais desenvolvedores.*

## Operação (depois da publicação)

### Rotas

| Rota | Quem usa | O que faz |
|---|---|---|
| `/voluntarios` | Visitante | Galeria pública, só com perfis aprovados |
| `/cadastro` | Voluntário | Envia o próprio perfil, que entra como pendente |
| `/login` | Administrador | Entrada da área admin (não há link na galeria) |
| `/admin/pendentes` | Administrador | Aba "Pendentes" (aprovar ou rejeitar) e aba "Todos os voluntários" (suspender, remover ou reativar) |

### Criar um administrador

1. No painel do Supabase: **Authentication → Users → Add user**, com e-mail e senha.
2. A conta vira administrador automaticamente (trigger `on_auth_user_created_admin` grava em `tb_admin`).

### Desativar um administrador

No painel do Supabase: **Table Editor → `tb_admin`**, mude `status_admin` para `false`. O acesso ao admin é negado no próximo carregamento.

### Retirar um voluntário que saiu do Student Club

Em `/admin/pendentes`, aba **Todos os voluntários**:
- **Suspender**: o perfil sai da galeria até ser reativado.
- **Remover**: o perfil sai da galeria de forma definitiva.

> ⚠️ **Segurança:** mantenha **desligado** o cadastro público do Supabase Auth (**Authentication → Sign In / Providers → "Allow new users to sign up"**). Como toda conta nova vira administrador, o cadastro público ligado deixaria qualquer pessoa entrar no admin. O cadastro de voluntários não depende dessa opção.

## Estrutura de Arquivos

```text
vitrine-de-talentos/
├── .env.example              # Modelo das variáveis (copiar para frontend/.env.local)
├── .github/                  # Template de PR, CODEOWNERS e validador de commits
├── docs/                     # Contribuição, variáveis, login admin e evidências de testes
├── frontend/                 # Aplicação Next.js (galeria, cadastro e admin)
│   ├── .env.local            # Variáveis locais (git-ignored)
│   ├── app/                  # Páginas: voluntarios, cadastro, login e admin
│   ├── components/           # Componentes de tela
│   └── lib/                  # Acesso ao Supabase, autenticação e validações
├── supabase/
│   ├── config.toml           # Configurações do Supabase local
│   ├── seed.sql              # Dados fictícios para testes locais
│   ├── migrations/           # Tabelas, funções, triggers, RLS e bucket de fotos
│   └── tests/                # Testes do banco (pgTAP)
└── README.md
```
