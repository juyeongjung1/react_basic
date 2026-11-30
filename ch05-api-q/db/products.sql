CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  imagePath TEXT NOT NULL
);

INSERT INTO products (id, name, price, imagePath) VALUES
  (101, 'ノート', 250, '/images/products/notebook.svg'),
  (102, 'ボールペン', 120, '/images/products/ballpoint-pen.svg'),
  (103, '消しゴム', 100, '/images/products/eraser.svg'),
  (104, 'ファイル', 600, '/images/products/file-folder.svg'),
  (105, 'クリップ', 180, '/images/products/paper-clips.svg'),
  (106, '付箋', 240, '/images/products/sticky-notes.svg');
