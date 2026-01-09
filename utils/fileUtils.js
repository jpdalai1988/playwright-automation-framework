import fs from 'fs';
import path from 'path';

export function writeBookDetails(title, author, publisher) {
  const reportsDir = path.resolve('reports');

  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  const content = `
Title: ${title}
Author: ${author}
Publisher: ${publisher}
`;

  fs.writeFileSync(
    path.join(reportsDir, 'book-details.txt'),
    content,
    'utf-8'
  );
}
