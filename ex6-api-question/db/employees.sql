CREATE TABLE employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  department TEXT NOT NULL,
  isAtDesk INTEGER NOT NULL CHECK (isAtDesk IN (0, 1)),
  extension TEXT NOT NULL
);

INSERT INTO employees (id, name, department, isAtDesk, extension) VALUES
  (101, '田中 太郎', '開発部', 1, '2101'),
  (102, '鈴木 花子', '総務部', 0, '1201'),
  (103, '佐藤 健一', '営業部', 1, '3101'),
  (104, '伊藤 美咲', '開発部', 0, '2102');
