export default async function decorate(block) {
  // Block structure: single row with two cells
  // Cell 1: text content (h1, description, byline, button)
  // Cell 2: image
  const row = block.children[0];
  if (!row) return;

  const cells = [...row.children];
  const textCell = cells[0];
  const imageCell = cells[1];

  if (textCell) {
    textCell.classList.add('page-header-content');
  }

  if (imageCell) {
    imageCell.classList.add('page-header-image');
  }
}
