from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware  
import pandas as pd 
import io

from database import SessionLocal, Product

app = FastAPI()

# Configuração de CORS 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# LISTAGEM E FILTRO
@app.get("/products")
def list_products(category_id: int = None):
    db = SessionLocal()
    query = db.query(Product)
    if category_id:
        query = query.filter(Product.category_id == category_id)
    return query.all()

@app.get("/categories")
def get_categories():
    try:
        df = pd.read_csv("../data/categories.csv")
        return df.to_dict(orient="records")
    except Exception:
        return []

# EDIÇÃO 
@app.put("/products/{product_id}")
def update_product(product_id: int, updated_data: dict):
    db = SessionLocal()
    db_product = db.query(Product).filter(Product.id == product_id).first()
    
    if not db_product:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    db_product.name = updated_data.get("name", db_product.name)
    db_product.price = updated_data.get("price", db_product.price)
    db_product.category_id = updated_data.get("category_id", db_product.category_id)
    
    db.commit()
    return {"message": "Produto atualizado com sucesso"}

# UPLOAD VIA CSV 
@app.post("/upload-csv")
async def upload_csv(file: UploadFile = File(...)):
    contents = await file.read()
    # Lendo o CSV com Pandas 
    df = pd.read_csv(io.BytesIO(contents))
    
    db = SessionLocal()
    try:
        for _, row in df.iterrows():
            new_prod = Product(
                id=int(row['id']), 
                name=row['name'], 
                price=float(row['price']), 
                category_id=int(row['category_id'])
            )
            # .merge() 
            db.merge(new_prod)
        db.commit()
        return {"message": f"{len(df)} produtos processados!"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"Erro no CSV: {str(e)}")

# DADOS DE VENDAS PARA O DASHBOARD 
@app.get("/sales-stats")
def get_sales():
    try:
        df = pd.read_csv("../data/sales.csv")
        return df.to_dict(orient="records")
    except Exception:
        return []
