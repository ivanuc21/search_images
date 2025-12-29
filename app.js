const form = document.querySelector("#form");
const searchInput = document.querySelector('#search');
const imagesContainer = document.querySelector('#images_container');
const loader = document.querySelector('#loader');
const apiKey = 'qj_btTOtrejUFAEa3omPvvz2RkUdRUbx5S07ZQ6Gz3c';
const categoriesContainer = document.querySelector('#categories');

categoriesContainer.addEventListener('click', e => {
    if(e.target.classList.contains('btn')){
        const selectedCategory = e.target.dataset.category

        searchInput.value = selectedCategory;
        searchImages(selectedCategory);
    }
})
form.addEventListener('submit', e => {
    e.preventDefault();
    const searchTerm = searchInput.value;
    if (searchInput === '') {
        alert('Por favor, ingresa un término de búsqueda');
        return;
    }
    searchImages(searchTerm)
})

async function searchImages(value) {
    const URL = `https://api.unsplash.com/search/photos?page=1&query=${value}&client_id=${apiKey}`;
    loader.innerHTML = `
    <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
    </div>
    `;
    try {
        const response = await fetch(URL);
        const data = await response.json();
        console.log(data.results);
        if(data.results.length === 0){
            alert('No se encontraron resultados');
            loader.innerHTML = '';
            return;
        }
        showImages(data.results);
        loader.innerHTML = '';
    } catch (error) {
        alert(error);
    }
}

function showImages(images) {
    imagesContainer.innerHTML = '';

    images.forEach(img => {
        const divImage = document.createElement('div');
        divImage.classList.add('col');

        divImage.innerHTML = `
        <div class="card h-100 shadow-sm">
            <img src="${img.urls.regular}" class="card-img" alt="${img.alt_description}">
            <div class="card-body">
                <p class="card-text text-capitalize text-secondary">
                ${img.alt_description || ''}
                </p>
                <a href="${img.links.download}&force=true" target="_blank" class="btn btn-success" download="${img.alt_description}">Descargar</a>
            </div>
        </div>
        `
        imagesContainer.appendChild(divImage);
    })
}