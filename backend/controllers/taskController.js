
const mongoose = require('mongoose');
const Task = require('../models/Task');

const STATUS_VALIDOS = [
  'pendente',
  'em andamento',
  'concluida',
];

// Validar os dados recebidos
function validarDados(dados, atualizacao = false) {
  if (
    !dados ||
    typeof dados !== 'object' ||
    Array.isArray(dados)
  ) {
    return 'Informe os dados da tarefa.';
  }

  const { titulo, descricao, status } = dados;

  if (!atualizacao || titulo !== undefined) {
    if (typeof titulo !== 'string' || !titulo.trim()) {
      return 'O título da tarefa é obrigatório.';
    }

    if (titulo.trim().length > 150) {
      return 'O título deve ter no máximo 150 caracteres.';
    }
  }

  if (
    descricao !== undefined &&
    typeof descricao !== 'string'
  ) {
    return 'A descrição deve ser um texto.';
  }

  if (
    status !== undefined &&
    !STATUS_VALIDOS.includes(status)
  ) {
    return 'Status inválido.';
  }

  return null;
}

// Tratar erros do banco de dados
function tratarErro(erro, res, operacao) {
  if (erro.name === 'ValidationError') {
    return res.status(400).json({
      mensagem: 'Dados da tarefa inválidos.',
    });
  }

  if (erro.name === 'CastError') {
    return res.status(400).json({
      mensagem: 'Identificador inválido.',
    });
  }

  console.error(`Erro ao ${operacao} tarefa:`, erro);

  return res.status(500).json({
    mensagem: 'Erro interno no servidor.',
  });
}

// CRIAR TAREFA
const criarTarefa = async (req, res) => {
  try {
    const erroValidacao = validarDados(req.body);

    if (erroValidacao) {
      return res.status(400).json({
        mensagem: erroValidacao,
      });
    }

    const { titulo, descricao, status } = req.body;

    const tarefa = await Task.create({
      titulo: titulo.trim(),
      descricao: descricao?.trim() ?? '',
      status: status ?? 'pendente',
      usuario: req.usuario.id,
    });

    return res.status(201).json({
      mensagem: 'Tarefa criada com sucesso!',
      tarefa,
    });
  } catch (erro) {
    return tratarErro(erro, res, 'criar');
  }
};

// LISTAR TAREFAS
const listarTarefas = async (req, res) => {
  try {
    const tarefas = await Task.find({
      usuario: req.usuario.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json(tarefas);
  } catch (erro) {
    return tratarErro(erro, res, 'listar');
  }
};

// ATUALIZAR TAREFA
const atualizarTarefa = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        mensagem: 'Identificador da tarefa inválido.',
      });
    }

    const erroValidacao = validarDados(req.body, true);

    if (erroValidacao) {
      return res.status(400).json({
        mensagem: erroValidacao,
      });
    }

    const { titulo, descricao, status } = req.body;

    const atualizacoes = {};

    if (titulo !== undefined) {
      atualizacoes.titulo = titulo.trim();
    }

    if (descricao !== undefined) {
      atualizacoes.descricao = descricao.trim();
    }

    if (status !== undefined) {
      atualizacoes.status = status;
    }

    if (Object.keys(atualizacoes).length === 0) {
      return res.status(400).json({
        mensagem: 'Informe pelo menos um campo para atualizar.',
      });
    }

    const tarefa = await Task.findOneAndUpdate(
      {
        _id: id,
        usuario: req.usuario.id,
      },
      { $set: atualizacoes },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!tarefa) {
      return res.status(404).json({
        mensagem: 'Tarefa não encontrada.',
      });
    }

    return res.status(200).json({
      mensagem: 'Tarefa atualizada com sucesso!',
      tarefa,
    });
  } catch (erro) {
    return tratarErro(erro, res, 'atualizar');
  }
};

// EXCLUIR TAREFA
const excluirTarefa = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        mensagem: 'Identificador da tarefa inválido.',
      });
    }

    const tarefa = await Task.findOneAndDelete({
      _id: id,
      usuario: req.usuario.id,
    });

    if (!tarefa) {
      return res.status(404).json({
        mensagem: 'Tarefa não encontrada.',
      });
    }

    return res.status(200).json({
      mensagem: 'Tarefa excluída com sucesso!',
    });
  } catch (erro) {
    return tratarErro(erro, res, 'excluir');
  }
};

module.exports = {
  criarTarefa,
  listarTarefas,
  atualizarTarefa,
  excluirTarefa,
};
