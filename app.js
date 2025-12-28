const form = document.querySelector("#form");
const searchInput = document.querySelector('#search');
const imagesContainer = document.querySelector('#images_container');

const apiKey = 'qj_btTOtrejUFAEa3omPvvz2RkUdRUbx5S07ZQ6Gz3c';

form.addEventListener('submit', e => {
    e.preventDefault();
    const searchTerm = searchInput.value;
    if(searchInput === ''){
        alert('Por favor, ingresa un término de búsqueda'); 
        return;
    }
    searchImages(searchTerm)
})

async function searchImages(value){
    const URL = `https://api.unsplash.com/search/photos?page=1&query=${value}&client_id=${apiKey}`;

    try{
        const response = await fetch(URL);
        const data = await response.json();
        console.log(data.results);
        mostrarImagenes(data.results);
    }catch(error){
        console.log(error);
    }
}

