# Deploy no DirectAdmin (backend em public_html/api)

Layout final no servidor:

- `https://andersondom.com/` → frontend estático em `public_html/`
- `https://andersondom.com/api` → backend FastAPI em `public_html/api/` (Passenger)

## 1. O que subir (via FTP)

**Frontend** — copie o conteúdo de `frontend/dist/` para `public_html/`:

```
public_html/
├── index.html
├── 404.html
├── assets/
├── blog/  diagnostico/  sobre/  contato/  privacidade/
└── api/                     <- pasta do backend (item 2)
```

Como o build é pré-renderizado (cada rota tem sua pasta com `index.html`), o
Apache serve todas as páginas sem precisar de regra de rewrite.

**Backend** — envie a pasta `backend/` para dentro de `public_html` e renomeie
para `api`:

```
public_html/api/
├── passenger_wsgi.py        <- ponto de entrada do Passenger
├── main.py
├── requirements.txt
├── init_db.py
├── install.py
└── .env                     <- com o DATABASE_URL real
```

A pasta `backend/public/` e o `../frontend/dist` são apenas para rodar o site
completo localmente; no servidor eles não são usados (o Apache serve o
frontend). Se quiser reduzir o upload, pode omitir `public/`, `__pycache__` e
`.venv`.

## 2. Configurar no painel

1. DirectAdmin → **Setup Python app** (CloudLinux / Selector de Python) → *Add*.
2. Preencha:
   - **Application root**: `public_html/api`
   - **Application URL**: `api`
   - **Application startup file**: `passenger_wsgi.py`
   - **Python version**: 3.12 ou 3.13
3. Clique em **Run pip requirements** (ou via SSH:
   `~/virtualenv/<usuário>/<domínio>/bin/pip install -r requirements.txt`
   dentro de `public_html/api`).
4. Clique em **Restart** na tela do app Python.

O `passenger_wsgi.py` localiza sozinho o virtualenv do painel. O Passenger
remove o prefixo `/api` antes de chamar o app (um request a `/api/health`
chega como `/health`); o `main.py` já registra as rotas nos dois formatos,
então nada precisa ser ajustado para o caminho de montagem.

## 3. Banco de dados

1. Crie o banco MySQL no painel (MySQL Management) e edite `public_html/api/.env`:
   ```
   DATABASE_URL=mysql+pymysql://usuario:senha@localhost/nome_do_banco?charset=utf8&ssl_disabled=true
   ```
   Em MySQL local do servidor normalmente é preciso `ssl_disabled=true`
   (o MariaDB local não oferece TLS). Para banco externo com TLS, omita.
2. Via SSH, em `public_html/api`: `python init_db.py` — cria a tabela
   `blog_subscribers` sem alterar nada que já exista.

## 4. Verificação pós-deploy

| URL | Esperado |
|---|---|
| `https://andersondom.com/` | HTML do site (200) |
| `https://andersondom.com/sobre` | HTML (200) |
| `https://andersondom.com/diagnostico` | HTML (200) |
| `https://andersondom.com/api/health` | `{"status":"ok"}` |
| `https://andersondom.com/api/content` | JSON com posts |
| `https://andersondom.com/robots.txt` | texto simples |
| `https://andersondom.com/sitemap.xml` | XML |
| `https://andersondom.com/rota-inexistente` | 404 servido pelo Apache |

## 5. Solução de problemas

- **"ModuleNotFoundError: a2wsgi" / 503**: rode **Run pip requirements** no
  painel e reinicie o app — as dependências não estão no virtualenv selecionado.
- **`/api/health` dá 404 do Apache**: confira **Application URL** = `api` e
  **Application root** = `public_html/api`, depois reinicie o app.
- **`/api/subscribe` dá 503**: falha de conexão com o banco — valide o
  `DATABASE_URL` do `.env` e rode `python init_db.py` via SSH.
- **Mudou código e nada aconteceu**: reinicie o app Python no painel; o
  Passenger mantém o processo antigo em memória.
- **Frontend desatualizado**: rebuild (`npm run build`) e reenvie o conteúdo de
  `frontend/dist` para `public_html` (não sobrescreva a pasta `api`).
