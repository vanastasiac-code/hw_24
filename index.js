const root = document.querySelector('#root');

const books = [
  {
    id: 1,

    title: 'JavaScript для початківців',

    author: 'Іван Петренко',

    year: 2021,

    description:
      'Книга знайомить з основами JavaScript та пояснює ключові поняття простою мовою.',
  },

  {
    id: 2,

    title: 'Сучасний JavaScript',

    author: 'Олена Коваль',

    year: 2020,

    description:
      'Посібник з сучасних можливостей JavaScript та прикладів їх використання.',
  },

  {
    id: 3,

    title: 'Веб-розробка з нуля',

    author: 'Андрій Мельник',

    year: 2019,

    description:
      'Книга про створення веб-застосунків з використанням HTML, CSS та JavaScript.',
  },
];

const listTitle = document.createElement('h1');
listTitle.classList.add('title');
listTitle.textContent = 'Список книг';

const grid = document.createElement('div');
grid.classList.add('grid');

root.append(listTitle, grid);

const divLeft = document.createElement('div');
divLeft.classList.add('left');

const divRight = document.createElement('div');
divRight.classList.add('right');

grid.append(divLeft, divRight);

const bookList = document.createElement('ul');
divLeft.append(bookList);

const markup = books
  .map(
    ({ id, title }) =>
      `<li id="${id}"><h2>${title}</h2><button>View Details</button></li>`
  )
  .join('');
bookList.insertAdjacentHTML('afterbegin', markup);
