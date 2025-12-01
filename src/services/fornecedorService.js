import * as fornecedorRepo from '../repositories/fornecedorRepository.js';

export async function createFornecedorService(db, data) {
  const { cnpj, nome, email } = data;

  if (!cnpj || !nome || !email) {
    const err = new Error('Campos obrigatórios: cnpj, nome, email.');
    err.status = 400;
    throw err;
  }

  const existsCnpj = await fornecedorRepo.findFornecedorByCnpj(db, cnpj);
  if (existsCnpj) {
    const err = new Error('CNPJ já cadastrado.');
    err.status = 409;
    throw err;
  }

  const existsEmail = await fornecedorRepo.findFornecedorByEmail(db, email);
  if (existsEmail) {
    const err = new Error('Email já cadastrado.');
    err.status = 409;
    throw err;
  }

  return await fornecedorRepo.createFornecedor(db, { cnpj, nome, email });
}

export async function getFornecedoresService(db) {
  return await fornecedorRepo.findAllFornecedores(db);
}

export async function getFornecedorByIdService(db, id) {
  return await fornecedorRepo.findFornecedorById(db, id);
}

export async function updateFornecedorService(db, id, data) {
  const { cnpj, nome, email } = data;
  if (!cnpj || !nome || !email) {
    const err = new Error('Campos obrigatórios: cnpj, nome, email.');
    err.status = 400;
    throw err;
  }

  const existing = await fornecedorRepo.findFornecedorById(db, id);
  if (!existing) {
    const err = new Error('Fornecedor não encontrado.');
    err.status = 404;
    throw err;
  }

  // Check uniqueness for cnpj/email (exclude current)
  const byCnpj = await fornecedorRepo.findFornecedorByCnpj(db, cnpj);
  if (byCnpj && byCnpj.id !== Number(id)) {
    const err = new Error('CNPJ já cadastrado por outro fornecedor.');
    err.status = 409;
    throw err;
  }

  const byEmail = await fornecedorRepo.findFornecedorByEmail(db, email);
  if (byEmail && byEmail.id !== Number(id)) {
    const err = new Error('Email já cadastrado por outro fornecedor.');
    err.status = 409;
    throw err;
  }

  const changes = await fornecedorRepo.updateFornecedor(db, id, { cnpj, nome, email });
  return changes;
}

export async function deleteFornecedorService(db, id) {
  const existing = await fornecedorRepo.findFornecedorById(db, id);
  if (!existing) {
    const err = new Error('Fornecedor não encontrado.');
    err.status = 404;
    throw err;
  }
  const changes = await fornecedorRepo.deleteFornecedor(db, id);
  return changes;
}
