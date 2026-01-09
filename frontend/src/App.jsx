import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  Upload,
  Filter,
  Package,
  DollarSign,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

function App() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const prodRes = await axios.get("127.0.0.1");
      const salesRes = await axios.get("127.0.0.1");
      setProducts(Array.isArray(prodRes.data) ? prodRes.data : []);
      setSales(Array.isArray(salesRes.data) ? salesRes.data : []);
    } catch (err) {
      console.error("Erro na conexão:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("127.0.0.1", formData);
      fetchData();
      alert("✅ Dados importados com sucesso!");
    } catch (err) {
      alert("❌ Erro no upload. Verifique o console.");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = Array.isArray(products)
    ? filterCategory
      ? products.filter((p) => p.category_id === parseInt(filterCategory))
      : products
    : [];

  const totalStockValue = filteredProducts.reduce(
    (acc, p) => acc + (p.price || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* Navbar Minimalista */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <TrendingUp size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            SmartMart <span className="text-blue-600">Solutions</span>
          </span>
        </div>
        <div className="text-sm font-medium text-slate-500 italic">
          Protótipo 2026 v1.0
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        {/* Header de Ações */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Painel de Operações
            </h2>
            <p className="text-slate-500">
              Monitore produtos, vendas e estoque em tempo real.
            </p>
          </div>

          <div className="flex gap-3">
            <label className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg cursor-pointer transition-all shadow-md active:scale-95">
              <Upload size={18} />
              <span className="font-medium">
                {loading ? "Enviando..." : "Importar CSV"}
              </span>
              <input
                type="file"
                className="hidden"
                onChange={handleFileUpload}
                accept=".csv"
              />
            </label>
          </div>
        </div>

        {/* Cards de Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
              <Package size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                Produtos
              </p>
              <h3 className="text-2xl font-bold">{filteredProducts.length}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                Valor em Estoque
              </p>
              <h3 className="text-2xl font-bold">
                R${" "}
                {totalStockValue.toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                })}
              </h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-orange-50 p-3 rounded-xl text-orange-600">
              <Filter size={24} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                Filtrar Categoria
              </p>
              <select
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full bg-transparent font-bold text-lg outline-none cursor-pointer"
              >
                <option value="">Todas</option>
                <option value="1">Eletrônicos</option>
                <option value="2">Eletrodomésticos</option>
                <option value="3">Móveis</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dashboard de Gráficos */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">
              Tendência de Vendas Mensais
            </h3>
            <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500 uppercase">
              Visualização 2026
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sales}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar
                  dataKey="total_price"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabela Profissional */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Inventário de Produtos</h3>
            <span className="text-sm text-slate-400 font-medium">
              {filteredProducts.length} itens listados
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-widest">
                  <th className="px-8 py-4 font-semibold text-left">Ref. ID</th>
                  <th className="px-8 py-4 font-semibold text-left">Produto</th>
                  <th className="px-8 py-4 font-semibold text-center">
                    Categoria
                  </th>
                  <th className="px-8 py-4 font-semibold text-right">
                    Preço Unitário
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p, idx) => (
                    <tr
                      key={p.id}
                      className={`group hover:bg-slate-50 transition-colors ${
                        idx !== filteredProducts.length - 1
                          ? "border-b border-slate-50"
                          : ""
                      }`}
                    >
                      <td className="px-8 py-4 font-mono text-xs text-slate-400">
                        #00{p.id}
                      </td>
                      <td className="px-8 py-4 font-semibold text-slate-700">
                        {p.name}
                      </td>
                      <td className="px-8 py-4 text-center">
                        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                          Cat {p.category_id}
                        </span>
                      </td>
                      <td className="px-8 py-4 text-right text-emerald-600 font-bold">
                        R$ {p.price?.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-3 opacity-30">
                        <AlertCircle size={48} />
                        <p className="font-medium text-lg">
                          Nenhum dado encontrado no sistema.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
