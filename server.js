const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const FILE = process.env.DATA_FILE || path.join(__dirname, "data", "menu.json");
const PASS = process.env.ADMIN_PASSWORD || "admin123";
const CONFIG = {
  nome: process.env.STORE_NAME || "Sorveteria Gelato",
  whatsapp: process.env.WHATSAPP || "5513999999999",
};

const SEED = [
  { id: "s1", cat: "Sorvetes", nome: "Chocolate Belga", desc: "Bola · cremoso e intenso", preco: 7, disp: true },
  { id: "s2", cat: "Sorvetes", nome: "Morango", desc: "Bola · com pedaços da fruta", preco: 7, disp: true },
  { id: "s3", cat: "Sorvetes", nome: "Doce de Leite", desc: "Bola · com ribbon", preco: 7, disp: true },
  { id: "p1", cat: "Picolés", nome: "Picolé de Limão", desc: "Refrescante", preco: 5, disp: true },
  { id: "p2", cat: "Picolés", nome: "Picolé de Coco", desc: "Cremoso", preco: 6, disp: true },
  { id: "m1", cat: "Milkshakes", nome: "Milkshake de Ovomaltine", desc: "400 ml", preco: 18, disp: true },
  { id: "c1", cat: "Casquinhas e Copos", nome: "Casquinha simples", desc: "1 bola", preco: 8, disp: true },
  { id: "c2", cat: "Casquinhas e Copos", nome: "Copo 3 bolas", desc: "3 sabores", preco: 20, disp: true },
  { id: "a1", cat: "Adicionais", nome: "Calda extra", desc: "Chocolate, morango ou caramelo", preco: 3, disp: true },
];

function load() {
  try { return JSON.parse(fs.readFileSync(FILE, "utf8")); }
  catch { save(SEED); return SEED; }
}
function save(items) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(items, null, 2));
}
function admin(req, res, next) {
  if (req.get("x-admin-password") !== PASS) return res.status(401).json({ erro: "Senha inválida" });
  next();
}
function clean(b, id) {
  const preco = parseFloat(b.preco);
  if (!b.nome || !b.cat || isNaN(preco)) return null;
  return { id, cat: String(b.cat).slice(0, 40), nome: String(b.nome).slice(0, 80),
           desc: String(b.desc || "").slice(0, 160), preco, disp: b.disp !== false };
}

app.get("/api/config", (_, res) => res.json(CONFIG));
app.get("/api/menu", (_, res) => res.json(load()));
app.post("/api/login", admin, (_, res) => res.json({ ok: true }));
app.post("/api/items", admin, (req, res) => {
  const it = clean(req.body, "i" + Date.now());
  if (!it) return res.status(400).json({ erro: "Dados inválidos" });
  const items = load(); items.push(it); save(items); res.json(it);
});
app.put("/api/items/:id", admin, (req, res) => {
  const items = load(), i = items.findIndex((x) => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ erro: "Não encontrado" });
  const it = clean({ ...items[i], ...req.body }, items[i].id);
  if (!it) return res.status(400).json({ erro: "Dados inválidos" });
  items[i] = it; save(items); res.json(it);
});
app.delete("/api/items/:id", admin, (req, res) => {
  save(load().filter((x) => x.id !== req.params.id)); res.json({ ok: true });
});

app.use(express.static(path.join(__dirname, "public")));
app.listen(process.env.PORT || 3000, () => console.log("Rodando"));
