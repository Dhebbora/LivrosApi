const API_URL = 'http://localhost:9090/api/livros';

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('formNovoLivro').addEventListener('submit', adicionarLivro);
    carregarTodosLivros();
});

async function carregarTodosLivros() {
    try {
        mostrarCarregando('listaLivros');
        const response = await fetch(API_URL);
        const livros = await response.json();

        atualizarEstatisticas(livros);
        exibirLivros(livros);
    } catch (erro) {
        mostrarErro('listaLivros', 'Erro ao carregar livros: ' + erro.message);
    }
}

async function carregarTodosLivrosBusca() {
    try {
        mostrarCarregando('resultadoBusca');
        const response = await fetch(API_URL);
        console.log('Response status:', response.status);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const livros = await response.json();
        console.log('Livros recebidos:', livros);

        if (!Array.isArray(livros)) {
            console.error('Resposta não é um array!', livros);
            mostrarErro('resultadoBusca', 'Erro ao processar dados');
            return;
        }

        if (livros.length === 0) {
            mostrarErro('resultadoBusca', 'Nenhum livro cadastrado');
            return;
        }

        exibirResultadoBuscaSimples(livros);
    } catch (erro) {
        console.error('Erro em carregarTodosLivrosBusca:', erro);
        mostrarErro('resultadoBusca', 'Erro ao carregar livros: ' + erro.message);
    }
}

async function adicionarLivro(e) {
    e.preventDefault();

    const livro = {
        titulo: document.getElementById('titulo').value,
        autor: document.getElementById('autor').value,
        isbn: document.getElementById('isbn').value,
        genero: document.getElementById('genero').value,
        numeroPaginas: parseInt(document.getElementById('numeroPaginas').value) || null,
        dataPublicacao: document.getElementById('dataPublicacao').value || null,
        status: document.getElementById('status').value,
        inicioLeitura: document.getElementById('inicioLeitura').value || null,
        nota: document.getElementById('nota').value ? parseInt(document.getElementById('nota').value) : null,
        comentario: document.getElementById('comentario').value || null
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(livro)
        });

        if (!response.ok) {
            const erro = await response.json();
            throw new Error(erro.message || 'Erro ao adicionar livro');
        }

        mostrarSucesso('mensagemFormulario', 'Livro adicionado com sucesso!');
        document.getElementById('formNovoLivro').reset();
        atualizarCamposStatus();
        carregarTodosLivros();
    } catch (erro) {
        mostrarErro('mensagemFormulario', 'Erro: ' + erro.message);
    }
}


async function buscarPorGenero() {
    const genero = document.getElementById('generoBusca').value;
    if (!genero) {
        mostrarErro('resultadoBusca', 'Digite um gênero para buscar');
        return;
    }

    try {
        mostrarCarregando('resultadoBusca');
        const response = await fetch(`${API_URL}/genero/${encodeURIComponent(genero)}`);
        const livros = await response.json();

        if (livros.length === 0) {
            mostrarErro('resultadoBusca', 'Nenhum livro encontrado para este gênero');
            return;
        }

        exibirResultadoBusca(livros);
    } catch (erro) {
        mostrarErro('resultadoBusca', 'Erro na busca: ' + erro.message);
    }
}


function removerAcentos(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}


async function carregarAutoresCheckboxes() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const todosLivros = await response.json();

        const autoresUnicos = [...new Set(todosLivros.map(livro => livro.autor))].sort();

        const listaAutores = document.getElementById('listaAutores');
        listaAutores.innerHTML = '';

        autoresUnicos.forEach(autor => {
            const divAutor = document.createElement('div');
            divAutor.style.cssText = 'display: flex; align-items: center; padding: 8px; background: #f9f9f9; border-radius: 5px; cursor: pointer; transition: all 0.3s;';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = `autor_${autor}`;
            checkbox.value = autor;
            checkbox.style.marginRight = '10px';

            const label = document.createElement('label');
            label.htmlFor = `autor_${autor}`;
            label.textContent = autor;
            label.style.cursor = 'pointer';
            label.style.flex = '1';

            checkbox.addEventListener('change', filtrarPorAutoresCheckboxes);

            divAutor.addEventListener('mouseenter', function () {
                this.style.background = '#e8e8e8';
            });
            divAutor.addEventListener('mouseleave', function () {
                this.style.background = '#f9f9f9';
            });

            divAutor.appendChild(checkbox);
            divAutor.appendChild(label);
            listaAutores.appendChild(divAutor);
        });
    } catch (erro) {
        console.error('Erro ao carregar autores:', erro);
        document.getElementById('listaAutores').innerHTML = '<div class="error">Erro ao carregar autores</div>';
    }
}

async function filtrarPorAutoresCheckboxes() {
    const checkboxes = document.querySelectorAll('#listaAutores input[type="checkbox"]:checked');

    if (checkboxes.length === 0) {
        document.getElementById('resultadoBusca').innerHTML = '';
        return;
    }

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const todosLivros = await response.json();
        const autoresSelecionados = Array.from(checkboxes).map(cb => cb.value);

        const livrosFiltrados = todosLivros.filter(livro =>
            autoresSelecionados.includes(livro.autor)
        );

        if (livrosFiltrados.length === 0) {
            document.getElementById('resultadoBusca').innerHTML = '<div class="empty-state">Nenhum livro encontrado</div>';
        } else {
            exibirResultadoBuscaSimples(livrosFiltrados);
        }
    } catch (erro) {
        mostrarErro('resultadoBusca', 'Erro ao filtrar livros: ' + erro.message);
        console.error('Erro em filtrarPorAutoresCheckboxes:', erro);
    }
}


async function deletarLivro(id) {
    if (!confirm('Tem certeza que deseja deletar este livro?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Erro ao deletar livro');
        }

        mostrarSucesso('listaLivros', 'Livro deletado com sucesso!');
        carregarTodosLivros();
    } catch (erro) {
        mostrarErro('listaLivros', 'Erro ao deletar: ' + erro.message);
    }
}


function exibirLivros(livros) {
    const container = document.getElementById('listaLivros');

    if (livros.length === 0) {
        container.innerHTML = `
                    <div class="empty-state">
                        <p>Nenhum livro cadastrado ainda</p>
                        <p>Adicione seu primeiro livro usando o formulário ao lado!</p>
                    </div>
                `;
        return;
    }

    container.innerHTML = livros.map(livro => `
                <div class="book-card">
                    <div class="book-title">${livro.titulo}</div>
                    <div class="book-author">👤 ${livro.autor}</div>
                    <div class="book-info">
                        ${livro.genero ? `<div>📂 <strong>Gênero:</strong> ${livro.genero}</div>` : ''}
                        ${livro.numeroPaginas ? `<div>📄 <strong>Páginas:</strong> ${livro.numeroPaginas}</div>` : ''}
                        ${livro.dataPublicacao ? `<div>📅 <strong>Publicado:</strong> ${formatarData(livro.dataPublicacao)}</div>` : ''}
                        <div>📍 <strong>Status:</strong> ${getStatusLabel(livro.status)}</div>
                        ${livro.inicioLeitura ? `<div>🚀 <strong>Começou em:</strong> ${formatarData(livro.inicioLeitura)}</div>` : ''}
                        ${livro.nota ? `<div>⭐ <strong>Nota:</strong> ${livro.nota}/5</div>` : ''}
                    </div>
                    ${livro.comentario ? `<div style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 10px 0; font-size: 0.9em; border-left: 3px solid #667eea;"><strong>Comentário:</strong> ${livro.comentario}</div>` : ''}
                    <div class="book-isbn">ISBN: ${livro.isbn}</div>
                    <button class="btn-danger" onclick="deletarLivro(${livro.id})">🗑️ Deletar</button>
                </div>
            `).join('');
}


function exibirResultadoBuscaSimples(livros) {
    console.log('exibirResultadoBuscaSimples chamado com:', livros);
    const container = document.getElementById('resultadoBusca');

    if (!Array.isArray(livros) || livros.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhum livro encontrado</p></div>';
        return;
    }

    let html = `
                <div style="margin-top: 20px;">
                    <h3>${livros.length} livro(s) cadastrado(s)</h3>
                    <div style="list-style: none; padding: 0;">
            `;

    livros.forEach((livro, index) => {
        html += `
                    <div style="background: #f9f9f9; padding: 12px; margin: 8px 0; border-radius: 5px; border-left: 4px solid #667eea; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <strong style="font-size: 1.1em; color: #333;">${livro.titulo || 'Sem título'}</strong>
                        </div>
                        <div style="background: ${getStatusColor(livro.status)}; color: white; padding: 6px 12px; border-radius: 20px; font-weight: 600; font-size: 0.9em;">
                            ${getStatusLabel(livro.status)}
                        </div>
                    </div>
                `;
    });

    html += `
                    </div>
                </div>
            `;

    container.innerHTML = html;
}


function exibirResultadoBusca(livros) {
    console.log('exibirResultadoBusca chamado com:', livros);
    const container = document.getElementById('resultadoBusca');

    if (!Array.isArray(livros)) {
        console.error('livros não é um array:', typeof livros, livros);
        livros = [livros]; 
    }

    if (livros.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhum livro encontrado</p></div>';
        return;
    }

    let html = `
                <div style="margin-top: 20px;">
                    <h3>${livros.length} resultado(s) encontrado(s)</h3>
                    <div class="books-list" style="margin-top: 15px;">
            `;

    livros.forEach(livro => {
        console.log('Processando livro:', livro);
        html += `
                            <div class="book-card">
                                <div class="book-title">${livro.titulo || 'Sem título'}</div>
                                <div class="book-author">👤 ${livro.autor || 'Sem autor'}</div>
                                <div class="book-info">
                                    ${livro.genero ? `<div>📂 <strong>Gênero:</strong> ${livro.genero}</div>` : ''}
                                    ${livro.numeroPaginas ? `<div>📄 <strong>Páginas:</strong> ${livro.numeroPaginas}</div>` : ''}
                                    ${livro.dataPublicacao ? `<div>📅 <strong>Publicado:</strong> ${formatarData(livro.dataPublicacao)}</div>` : ''}
                                    <div>📍 <strong>Status:</strong> ${livro.status ? getStatusLabel(livro.status) : 'Sem status'}</div>
                                    ${livro.inicioLeitura ? `<div>🚀 <strong>Começou em:</strong> ${formatarData(livro.inicioLeitura)}</div>` : ''}
                                    ${livro.nota ? `<div>⭐ <strong>Nota:</strong> ${livro.nota}/5</div>` : ''}
                                </div>
                                ${livro.comentario ? `<div style="background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 10px 0; font-size: 0.9em; border-left: 3px solid #667eea;"><strong>Comentário:</strong> ${livro.comentario}</div>` : ''}
                                <div class="book-isbn">ISBN: ${livro.isbn || 'Sem ISBN'}</div>
                                <button class="btn-danger" onclick="deletarLivro(${livro.id})">🗑️ Deletar</button>
                            </div>
                        `;
    });

    html += `
                    </div>
                </div>
            `;

    container.innerHTML = html;
}


function atualizarEstatisticas(livros) {
    const totalLivros = livros.length;
    const livrosLidos = livros.filter(l => l.status === 'LIDO').length;
    const livrosNaoLidos = livros.filter(l => l.status === 'NAO_LIDO').length;
    const autoresUnicos = new Set(livros.map(l => l.autor)).size;
    const totalPaginas = livros.filter(l => l.status === 'LIDO').reduce((sum, l) => sum + (l.numeroPaginas || 0), 0);

    document.getElementById('totalLivros').textContent = totalLivros;
    document.getElementById('livrosLidos').textContent = livrosLidos;
    document.getElementById('livrosNaoLidos').textContent = livrosNaoLidos;
    document.getElementById('totalAutores').textContent = autoresUnicos;
    document.getElementById('totalPaginas').textContent = totalPaginas;
}


function mostrarErro(elementId, mensagem) {
    document.getElementById(elementId).innerHTML = `<div class="error">${mensagem}</div>`;
}

function mostrarSucesso(elementId, mensagem) {
    document.getElementById(elementId).innerHTML = `<div class="success">${mensagem}</div>`;
    setTimeout(() => {
        document.getElementById(elementId).innerHTML = '';
    }, 3000);
}

function mostrarCarregando(elementId) {
    document.getElementById(elementId).innerHTML = '<div class="loading">⏳ Carregando...</div>';
}

function formatarData(data) {
    if (!data) return '';
    const date = new Date(data);
    return date.toLocaleDateString('pt-BR');
}

function getStatusLabel(status) {
    const statusLabels = {
        'LIDO': '✅ Lido',
        'LENDO': '📖 Lendo',
        'NAO_LIDO': '❌ Falta ler'
    };
    return statusLabels[status] || status;
}

function getStatusColor(status) {
    const statusColors = {
        'LIDO': '#4CAF50',        
        'LENDO': '#2196F3',       
        'NAO_LIDO': '#FF9800'     
    };
    return statusColors[status] || '#999999';
}


function mudaAbaTodosLivros() {
    mudarAba('abaTodos', 0);
    carregarTodosLivrosBusca();
}

function mudaAbaGenero() {
    mudarAba('abaGenero', 1);
    document.getElementById('generoBusca').focus();
}

function mudaAbaAutor() {
    mudarAba('abaAutor', 2);
    carregarAutoresCheckboxes();
}

function mudarAba(abaId, indice) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(abaId).classList.add('active');
    document.querySelectorAll('.tab-button')[indice].classList.add('active');

    document.getElementById('resultadoBusca').innerHTML = '';
}


function atualizarCamposStatus() {
    const status = document.getElementById('status').value;
    const grupoNota = document.getElementById('grupoNota');
    const grupoComentario = document.getElementById('grupoComentario');

    if (status === 'LIDO') {
        grupoNota.style.display = 'block';
        grupoComentario.style.display = 'block';
    } else {
        grupoNota.style.display = 'none';
        grupoComentario.style.display = 'none';
        document.getElementById('nota').value = '';
        document.getElementById('comentario').value = '';
    }
}