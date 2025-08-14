const queryString = window.location.search;

const params = new URLSearchParams(queryString);

const id = params.get('id');

const container = document.getElementById('container');

fetch(`http://localhost:3000/livros/${id}`)
.then(res => res.json())
.then(res => {

    document.title = res.nome;

    // Colunas: imagem à esquerda, infos à direita
    const colImg = document.createElement('div');
    colImg.className = 'col-img';
    const colInfo = document.createElement('div');
    colInfo.className = 'col-info';

    const nome = document.createElement('h2');
    const imagem = document.createElement('img');
    const preco = document.createElement('p');
    preco.className = 'preco';
    const descricao = document.createElement('p');

    const btnExcluir = document.createElement('button');
    btnExcluir.setAttribute('id', 'btnExcluir');
    btnExcluir.innerText = "Excluir";
    btnExcluir.addEventListener('click', async () => {
        fetchExcluir();
    });

    nome.innerText = res.nome;
    preco.innerText = "R$ " + res.preco;
    imagem.src = res.imagem;
    imagem.alt = res.nome || 'Imagem do livro';
    descricao.innerText = res.descricao;

    colImg.appendChild(imagem);
    colInfo.appendChild(nome);
    colInfo.appendChild(preco);
    colInfo.appendChild(descricao);
    colInfo.appendChild(btnExcluir);

    container.appendChild(colImg);
    container.appendChild(colInfo);
})

function fetchExcluir(){
    fetch(`http://localhost:3000/livros/${id}`, {
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(res =>  alert('Livro excluído com sucesso'))
}