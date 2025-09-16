document.addEventListener('DOMContentLoaded', function() {
    const booksTab = document.getElementById('books-tab');
    const paintingsTab = document.getElementById('paintings-tab');
    const booksSection = document.getElementById('books-section');
    const paintingsSection = document.getElementById('paintings-section');

    function showBooks() {
        booksSection.classList.remove('hidden');
        booksSection.classList.add('grid');
        paintingsSection.classList.add('hidden');
        paintingsSection.classList.remove('grid');

        booksTab.classList.add('active');
        booksTab.classList.remove('border-transparent');
        booksTab.classList.add('border-white');

        paintingsTab.classList.remove('active');
        paintingsTab.classList.add('border-transparent');
        paintingsTab.classList.remove('border-white');
    }

    function showPaintings() {
        paintingsSection.classList.remove('hidden');
        paintingsSection.classList.add('grid');
        booksSection.classList.add('hidden');
        booksSection.classList.remove('grid');

        paintingsTab.classList.add('active');
        paintingsTab.classList.remove('border-transparent');
        paintingsTab.classList.add('border-white');

        booksTab.classList.remove('active');
        booksTab.classList.add('border-transparent');
        booksTab.classList.remove('border-white');
    }

    booksTab.addEventListener('click', showBooks);
    paintingsTab.addEventListener('click', showPaintings);

    showBooks();
});