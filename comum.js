const $ = (s, e = document) => e.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const deIso = s => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d, 12); };
const somar = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const hoje = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
const segunda = d => somar(d, -((d.getDay() + 6) % 7));
const br = s => s ? s.split("-").reverse().join("/") : "";
const brCurto = d => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
const reais = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const guardar = { ler(k, s = localStorage) { try { return JSON.parse(s.getItem(k)); } catch { return null; } }, por(k, v, s = localStorage) { try { v == null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch { } } };

/** Conversa com a planilha. Senha e PIN vão no corpo do pedido, nunca no endereço. */
async function api(acao, dados = {}) {
  let r;
  try {
    const resp = await fetch(window.SELECT_API, { method: "POST", body: JSON.stringify({ acao, ...dados }) });
    r = await resp.json();
  } catch { throw new Error("Sem conexão com a planilha. Confira a internet e tente de novo."); }
  if (!r.ok) throw new Error(r.erro);
  return r;
}
