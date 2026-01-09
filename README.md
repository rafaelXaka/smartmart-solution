markdown

# 🛒 SmartMart Solutions - Dashboard de Operações

Protótipo funcional de uma plataforma de gestão varejista desenvolvida para o desafio técnico de Desenvolvedor(a) Fullstack. A aplicação permite a visualização de produtos, análise de vendas através de dashboards dinâmicos e importação de dados via arquivos CSV.

## 🚀 Tecnologias Utilizadas

### Back-end

- **Python 3.14+**: Linguagem base.
- **FastAPI**: Framework web de alta performance.
- **SQLAlchemy**: ORM para manipulação do banco de dados.
- **Pandas**: Processamento e manipulação dos dados dos arquivos CSV.
- **SQLite**: Banco de dados relacional leve e portátil.

### Front-end

- **React (Vite)**: Framework para construção da interface.
- **Tailwind CSS**: Estilização baseada em utilitários.
- **Recharts**: Biblioteca para visualização de dados e gráficos.
- **Lucide React**: Biblioteca de ícones modernos.
- **Axios**: Cliente HTTP para integração com a API.

## 📦 Estrutura do Projeto

```text
smartmart-solution/
├── backend/          # API FastAPI e Banco de Dados
│   ├── main.py       # Endpoints e lógica de negócio
│   ├── database.py   # Configuração do SQLite e Modelos
│   └── smartmart.db  # Banco de dados (gerado automaticamente)
├── frontend/         # Interface React
│   ├── src/          # Código fonte (App.jsx, index.css)
│   └── package.json  # Dependências do Front
└── data/             # Arquivos CSV originais (products, sales, categories)
Use o código com cuidado.

🛠️ Como Rodar o Projeto
1. Preparando o Back-end
Entre na pasta backend: cd backend
Crie um ambiente virtual: python -m venv venv
Ative o ambiente:
Windows: source venv/Scripts/activate
Linux/Mac: source venv/bin/activate
Instale as dependências: pip install fastapi uvicorn pandas sqlalchemy python-multipart
Inicie o servidor: python -m uvicorn main:app --reload
A API estará disponível em: http://localhost:8000
2. Preparando o Front-end
Abra um novo terminal na pasta frontend: cd frontend
Instale as dependências: npm install
Inicie o servidor de desenvolvimento: npm run dev
Acesse no navegador: http://localhost:5173
📊 Importação de Dados
Para popular o banco de dados inicial:
Acesse a documentação automática da API: http://localhost:8000/docs
Localize o endpoint POST /upload-csv.
Clique em Try it out, selecione o arquivo products.csv da pasta data e clique em Execute.
O Dashboard no React será atualizado automaticamente ao recarregar a página.
Desenvolvido como parte do processo seletivo da Apollo Solutions Dev. 🚀
```
