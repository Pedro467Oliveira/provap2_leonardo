export async function createFornecedor(db, { cnpj, nome, email }) {
  const sql = `INSERT INTO fornecedor (cnpj, nome, email) VALUES (?, ?, ?)`;
  const result = await db.run(sql, [cnpj, nome, email]);
  return { id: result.lastID };
}

export async function findFornecedorByCnpj(db, cnpj) {
  const r = await db.get(`SELECT * FROM fornecedor WHERE cnpj = ?`, [cnpj]);
  return r;
}

export async function findFornecedorByEmail(db, email) {
  const r = await db.get(`SELECT * FROM fornecedor WHERE email = ?`, [email]);
  return r;
}

export async function findAllFornecedores(db) {
  const rows = await db.all("SELECT * FROM fornecedor");
  return rows;
}

export async function findFornecedorById(db, id) {
  const r = await db.get(`SELECT * FROM fornecedor WHERE id = ?`, [id]);
  return r;
}

export async function updateFornecedor(db, id, { cnpj, nome, email }) {
  const sql = `UPDATE fornecedor SET cnpj = ?, nome = ?, email = ? WHERE id = ?`;
  const result = await db.run(sql, [cnpj, nome, email, id]);
  return result.changes;
}

export async function deleteFornecedor(db, id) {
  const result = await db.run(`DELETE FROM fornecedor WHERE id = ?`, [id]);
  return result.changes;
}
