export default async function decorate(block) {
  const rows = [...block.children];

  // First row is the header (heading + View All)
  const headerRow = rows[0];
  if (headerRow) {
    headerRow.classList.add('news-header');
  }

  // Remaining rows are news cards (each has image cell + content cell)
  const cardRows = rows.slice(1);
  const cardsContainer = document.createElement('div');
  cardsContainer.classList.add('news-cards');

  cardRows.forEach((row) => {
    const cells = [...row.children];
    const card = document.createElement('div');
    card.classList.add('news-card');

    // Image cell
    const imageCell = cells[0];
    if (imageCell) {
      const img = imageCell.querySelector('img');
      if (img) {
        const imageWrapper = document.createElement('div');
        imageWrapper.classList.add('news-card-image');
        imageWrapper.appendChild(img);
        card.appendChild(imageWrapper);
      }
    }

    // Content cell
    const contentCell = cells[1];
    if (contentCell) {
      const contentWrapper = document.createElement('div');
      contentWrapper.classList.add('news-card-content');

      const paragraphs = [...contentCell.querySelectorAll('p, h4')];
      paragraphs.forEach((el) => {
        if (el.tagName === 'H4') {
          // Title heading
          contentWrapper.appendChild(el);
        } else if (el.querySelector('strong')) {
          // Category label
          el.classList.add('category');
          contentWrapper.appendChild(el);
        } else {
          const text = el.textContent.trim();
          // Date pattern: YYYY-MM-DD
          if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
            el.classList.add('date');
            contentWrapper.appendChild(el);
          } else if (text.includes(',') && text.length < 30) {
            // Location (e.g., "Tokyo, Japan")
            el.classList.add('location');
            contentWrapper.appendChild(el);
          } else {
            // Description
            el.classList.add('description');
            contentWrapper.appendChild(el);
          }
        }
      });

      card.appendChild(contentWrapper);
    }

    cardsContainer.appendChild(card);

    // Remove original row
    row.remove();
  });

  block.appendChild(cardsContainer);
}
