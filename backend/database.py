from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# 1. Cria o arquivo do banco de dados na pasta atual
SQLALCHEMY_DATABASE_URL = "sqlite:///./smartmart.db"

# 2. Configura o motor do banco (Engine)
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# 3. Configura a sessão
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 4. Classe base que o banco usa para criar as tabelas
Base = declarative_base()

# 5. Definição da Tabela de Produtos 
class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    price = Column(Float)
    category_id = Column(Integer)

# 6. Função para criar as tabelas automaticamente quando o código rodar
def create_db():
    Base.metadata.create_all(bind=engine)
