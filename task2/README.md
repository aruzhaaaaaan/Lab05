# Лабораторная работа 5.2: Типизация state и событий

## Описание

Реализано React-приложение для поиска пользователей с полной типизацией состояния (state) и обработчиков событий на TypeScript. Приложение демонстрирует правильное использование типов для `useState`, `React.ChangeEvent` и `React.MouseEvent`.

## Структура проекта

```
src/
  ├── types.ts       - Интерфейсы и типы данных
  ├── SearchApp.tsx  - Компонент поиска пользователей
  ├── App.tsx        - Главный компонент приложения
  └── main.tsx       - Точка входа
```

## Типизация state и событий

### types.ts

```typescript
export interface User {
  name: string;
  email: string;
  age: number;
}
```

Определяет структуру пользователя, используемую во всём приложении.

### SearchApp.tsx

#### State типизация

```typescript
// Исходные данные
const INITIAL_DATA: User[] = [
  { name: "Alice Johnson", email: "alice@mail.com", age: 25 },
  { name: "Bob Smith", email: "bob@mail.com", age: 30 },
  // ... ещё 4 пользователя
];

// State переменные
const [users] = useState<User[]>(INITIAL_DATA);
const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
const [searchTerm, setSearchTerm] = useState<string>('');
```

- `users` — массив всех пользователей, тип `User[]`
- `filteredUsers` — отфильтрованный список пользователей, тип `User[]`
- `searchTerm` — поисковый запрос, тип `string`

#### Типизированные обработчики событий

**handleSearch:**
```typescript
const handleSearch = (event: React.ChangeEvent<HTMLInputElement>): void => {
  const term = event.target.value;
  setSearchTerm(term);
  setFilteredUsers(
    users.filter((u) =>
      u.name.toLowerCase().includes(term.toLowerCase())
    )
  );
};
```

- Параметр `event` имеет тип `React.ChangeEvent<HTMLInputElement>`
- Возвращаемый тип: `void`
- Фильтрует пользователей по имени (case-insensitive)
- Обновляет оба state: `searchTerm` и `filteredUsers`

**handleClear:**
```typescript
const handleClear = (event: React.MouseEvent<HTMLButtonElement>): void => {
  event.preventDefault();
  setSearchTerm('');
  setFilteredUsers(users);
};
```

- Параметр `event` имеет тип `React.MouseEvent<HTMLButtonElement>`
- Возвращаемый тип: `void`
- Очищает поисковый запрос и восстанавливает полный список

## Ключевые особенности реализации

1. **Типизация useState:**
   - Явное указание типа в `<User[]>`, `<string>`
   - Полная типизация переменных state

2. **Обработчики событий:**
   - `React.ChangeEvent<HTMLInputElement>` для input
   - `React.MouseEvent<HTMLButtonElement>` для кнопки
   - Явное указание return type: `: void`

3. **Фильтрация данных:**
   - Использование `.filter()` для поиска по имени
   - Case-insensitive поиск через `.toLowerCase()`

4. **Условный рендеринг:**
   - Проверка `filteredUsers.length === 0` для отображения "No results found"
   - Использование `.map()` для отображения списка

5. **Отсутствие any:**
   - Все типы явно указаны
   - Нет использования `any` типа

## Использованные технологии

- **React** 18.3.1 — UI библиотека
- **TypeScript** 5.2.2 — язык с типизацией
- **Vite** 5.0.8 — сборщик проекта

## Команды

```bash
# Установка зависимостей
npm install

# Развитие (dev server)
npm run dev

# Сборка для production
npm run build

# Preview сборки
npm run preview
```

## Функциональность приложения

1. **Поле ввода:** Поиск пользователей по имени в реальном времени
2. **Кнопка Clear:** Сброс поиска и восстановление полного списка
3. **Статистика:** Отображение общего количества и найденных пользователей
4. **Результаты:** Список найденных пользователей с информацией (имя, email, возраст)
5. **Empty state:** Сообщение "No results found" при пустом результате

## Примеры данных

По умолчанию приложение содержит 6 пользователей:
- Alice Johnson (25)
- Bob Smith (30)
- Carol White (28)
- David Brown (35)
- Emma Davis (27)
- Frank Miller (32)

## Коммиты в Git

- **Commit 1:** Инициализация проекта и создание типов
- **Commit 2:** Реализация SearchApp компонента с типизацией
- **Commit 3:** Финализация и тестирование поиска

## Соответствие требованиям

✅ `useState<User[]>` с явной типизацией  
✅ `useState<string>` для searchTerm  
✅ `React.ChangeEvent<HTMLInputElement>` для handleSearch  
✅ `React.MouseEvent<HTMLButtonElement>` для handleClear  
✅ Фильтрация пользователей по имени (case-insensitive)  
✅ Отображение "No results found" при пустом списке  
✅ Отсутствие `any` типов  
✅ Все файлы в формате .tsx/.ts  
✅ Минимум 3 коммита в Git  
✅ Все обработчики типизированы  

## Примечания

- Поиск работает в реальном времени по мере ввода
- Поиск не зависит от регистра букв
- Кнопка Clear полностью восстанавливает исходное состояние
- Компонент использует inline стили для простоты
