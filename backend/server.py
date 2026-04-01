from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

class RegistrationCreate(BaseModel):
    name: str
    email: str

class Registration(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class FAQItem(BaseModel):
    id: str
    question: str
    answer: str

class CurriculumModule(BaseModel):
    id: str
    number: str
    title: str
    description: str
    icon: str

@api_router.get("/")
async def root():
    return {"message": "Advanse IA API"}

@api_router.get("/faq", response_model=List[FAQItem])
async def get_faq():
    return [
        FAQItem(id="1", question="Como funciona a metodologia Advanse IA?", answer="A Advanse IA e uma metodologia completa que ensina voce a criar imagens de estudio profissionais usando inteligencia artificial. Voce aprendera desde os fundamentos ate tecnicas avancadas de geracao, edicao e pos-producao de imagens com qualidade de estudio."),
        FAQItem(id="2", question="Preciso de equipamento caro para comecar?", answer="Nao! Um dos grandes diferenciais da Advanse IA e justamente eliminar a necessidade de equipamentos caros. Tudo que voce precisa e um computador com acesso a internet. Nos ensinamos como usar ferramentas de IA para criar resultados que rivalizam com estudios profissionais."),
        FAQItem(id="3", question="Quanto tempo leva para ver resultados?", answer="Ja nas primeiras aulas voce sera capaz de gerar suas primeiras imagens de alta qualidade. Ao final do modulo 2, voce tera dominio suficiente para criar imagens de nivel profissional consistentemente."),
        FAQItem(id="4", question="Para quem e indicado o curso?", answer="O curso e ideal para fotografos que querem expandir seu portfolio, profissionais de marketing, criadores de conteudo, designers e qualquer pessoa interessada em criar imagens profissionais com IA."),
        FAQItem(id="5", question="Tenho acesso vitalicio ao conteudo?", answer="Sim! Ao se inscrever, voce recebe acesso vitalicio a todo o conteudo do curso, incluindo futuras atualizacoes e novos modulos que adicionarmos."),
        FAQItem(id="6", question="Existe suporte durante o curso?", answer="Sim, oferecemos suporte completo atraves de nossa comunidade exclusiva, alem de sessoes de mentoria em grupo semanais durante os primeiros 3 meses apos a inscricao."),
    ]

@api_router.get("/curriculum", response_model=List[CurriculumModule])
async def get_curriculum():
    return [
        CurriculumModule(id="1", number="01", title="Fundamentos de IA Generativa", description="Entenda os principios por tras da geracao de imagens com IA, modelos de difusao e como otimizar prompts para resultados profissionais.", icon="Brain"),
        CurriculumModule(id="2", number="02", title="Iluminacao Virtual de Estudio", description="Domine tecnicas de iluminacao Rembrandt, butterfly e split usando descritores de IA para replicar setups profissionais.", icon="Lightbulb"),
        CurriculumModule(id="3", number="03", title="Retrato e Moda com IA", description="Crie retratos e fotos de moda com qualidade editorial, dominando poses, expressoes e estilos visuais unicos.", icon="Camera"),
        CurriculumModule(id="4", number="04", title="Fotografia de Produto", description="Aprenda a gerar imagens de produtos com acabamento comercial, fundos limpos e composicoes que vendem.", icon="Package"),
        CurriculumModule(id="5", number="05", title="Pos-Producao Avancada", description="Tecnicas de refinamento, upscaling, correcao de cor e ajustes finais para resultados impecaveis.", icon="Wand2"),
        CurriculumModule(id="6", number="06", title="Portfolio e Monetizacao", description="Construa seu portfolio profissional e aprenda estrategias para monetizar suas habilidades no mercado.", icon="TrendingUp"),
    ]

@api_router.post("/register", response_model=Registration)
async def register(input: RegistrationCreate):
    reg = Registration(name=input.name, email=input.email)
    doc = reg.model_dump()
    await db.registrations.insert_one(doc)
    doc.pop('_id', None)
    return reg

@api_router.get("/registrations/count")
async def get_registration_count():
    count = await db.registrations.count_documents({})
    return {"count": count}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
