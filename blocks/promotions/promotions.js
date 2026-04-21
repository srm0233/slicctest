export default async function decorate(block) {
  const rows = [...block.children];
  const headerRow = rows[0];
  const cardRows = rows.slice(1);

  // Build cards container
  const cardsContainer = document.createElement('div');
  cardsContainer.className = 'promo-cards';

  cardRows.forEach((row) => {
    const cells = [...row.children];
    const imgCell = cells[0];
    const textCell = cells[1];

    const card = document.createElement('div');
    card.className = 'promo-card';

    // Find the link in text cell (last <p><a>)
    const allLinks = textCell.querySelectorAll('a');
    const cardLink = allLinks.length > 0 ? allLinks[allLinks.length - 1] : null;
    const href = cardLink ? cardLink.href : '#';

    const a = document.createElement('a');
    a.href = href;

    // Extract badge text (first <p> if it looks like a badge e.g. "50% Off")
    const paragraphs = [...textCell.querySelectorAll('p')];
    const h3 = textCell.querySelector('h3');

    // Check if first paragraph is a badge (short text, no link)
    const firstP = paragraphs[0];
    let badgeText = '';
    if (firstP && !firstP.querySelector('a') && firstP.textContent.trim().length < 20 && firstP !== h3?.parentElement) {
      const text = firstP.textContent.trim();
      if (text.includes('%') || text.toLowerCase().includes('off') || text.toLowerCase().includes('new') || text.toLowerCase().includes('free')) {
        badgeText = text;
      }
    }

    // Build card content
    if (badgeText) {
      const badge = document.createElement('span');
      badge.className = 'promo-badge';
      badge.textContent = badgeText;
      a.appendChild(badge);
    }

    // Image
    const img = imgCell.querySelector('img');
    if (img) {
      const picture = imgCell.querySelector('picture') || document.createElement('div');
      a.appendChild(picture.cloneNode(true));
    }

    // Title
    if (h3) {
      const h3Clone = h3.cloneNode(true);
      a.appendChild(h3Clone);
    }

    // Description paragraphs (skip badge, skip link-only paragraphs, skip period)
    paragraphs.forEach((p) => {
      const text = p.textContent.trim();
      if (text === badgeText) return;
      if (p.querySelector('a') && text === p.querySelector('a')?.textContent.trim()) return;
      if (text.startsWith('Promotion Period')) {
        // Format period
        const periodDiv = document.createElement('p');
        periodDiv.className = 'promo-period';
        const parts = text.replace('Promotion Period:', '').trim();
        periodDiv.innerHTML = `Promotion Period:&nbsp;&nbsp;<strong>${parts}</strong>`;
        a.appendChild(periodDiv);
        return;
      }
      const desc = document.createElement('p');
      desc.className = 'promo-desc';
      desc.textContent = text;
      a.appendChild(desc);
    });

    card.appendChild(a);
    cardsContainer.appendChild(card);
  });

  // Remove original card rows
  cardRows.forEach((row) => row.remove());

  // Append cards container after header
  block.appendChild(cardsContainer);
}
