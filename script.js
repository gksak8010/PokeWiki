document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('search-button');
    const pokemonNameInput = document.getElementById('pokemon-name');

    searchButton.addEventListener('click', () => {
        const name = pokemonNameInput.value;
        if (name) {
            console.log(`'${name}' 포켓몬 검색 시작...`);
            // 여기에 데이터베이스와 연동하는 코드가 들어감
            // 지금은 임시로 메시지만 출력
        } else {
            alert('포켓몬 이름을 입력해주세요.');
        }
    });
});