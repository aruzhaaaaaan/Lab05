# Лабораторная работа 5.1: Типизированные компоненты и валидация props

## Описание

Реализован React-приложение с использованием TypeScript для типизации props компонентов и данных. Приложение демонстрирует лучшие практики использования TypeScript в React.

## Структура проекта

```
src/
  ├── types.ts       - Интерфейсы и типы данных
  ├── UserCard.tsx   - Компонент профиля пользователя
  ├── SkillList.tsx  - Компонент списка навыков
  ├── App.tsx        - Главный компонент приложения
  └── main.tsx       - Точка входа
```

## Типизация и интерфейсы

### types.ts

#### User Interface
```typescript
interface User {
  name: string;
  email: string;
  age: number;
}
```
Описывает структуру данных пользователя.

#### SkillLevel Type
```typescript
type SkillLevel = 'Beginner' | 'Intermediate' | 'Expert';
```
Union type для ограничения возможных уровней навыков.

#### Skill Interface
```typescript
interface Skill {
  id: number;
  name: string;
  level: SkillLevel;
}
```
Описывает структуру навыка с идентификатором, именем и уровнем владения.

### UserCard.tsx

**Props interface:**
```typescript
interface UserCardProps {
  user: User;
  isActive?: boolean;
  children: React.ReactNode;
}
```

**Параметры:**
- `user` — объект пользователя типа `User`
- `isActive` — опциональный булевый флаг (по умолчанию `true`)
- `children` — любой React-контент (строки, JSX, массивы)

**Особенности:**
- Условная стилизация в зависимости от `isActive`
- Отображение статуса пользователя (Active/Inactive)
- Поддержка children для гибкого отображения контента

### SkillList.tsx

**Props interface:**
```typescript
interface SkillListProps {
  skills: Skill[];
}
```

**Параметры:**
- `skills` — массив объектов типа `Skill[]`

**Особенности:**
- Условное отображение цвета бейджа в зависимости от `SkillLevel`
- Цветовая схема:
  - Beginner: желтый (#ffc107)
  - Intermediate: голубой (#17a2b8)
  - Expert: зеленый (#28a745)
- Отображение сообщения при пустом списке

## Ключевые особенности реализации

1. **Строгая типизация:** Использован `"strict": true` в `tsconfig.json`
2. **Функциональные компоненты:** Все компоненты реализованы как `React.FC<Props>`
3. **Типизированные обработчики:** Все события типизированы через React типы
4. **Отсутствие `any`:** Полная типизация без использования `any`
5. **Union types:** Использование `SkillLevel` для ограничения возможных значений

## Использованные технологии

- **React** 18.3.1 — UI библиотека
- **TypeScript** 5.2.2 — язык с типизацией
- **Vite** 5.0.8 — сборщик проекта
- **Vite React Plugin** — поддержка React в Vite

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

## Коммиты в Git

- **Commit 1:** Инициализация проекта и создание типов
- **Commit 2:** Реализация компонентов UserCard и SkillList
- **Commit 3:** Финализация App.tsx и документация

## Соответствие требованиям

✅ Создан React + TypeScript проект через Vite  
✅ `"strict": true` установлен в tsconfig.json  
✅ Интерфейсы User, Skill и type SkillLevel определены  
✅ Компонент UserCard с типизацией props (опциональный isActive, children)  
✅ Компонент SkillList с использованием SkillLevel для условного стиля  
✅ Отсутствие `any` типов  
✅ Все файлы в формате .tsx/.ts  
✅ Минимум 3 коммита в Git  

## Примечания

- Все компоненты использованы в App.tsx с примерами данных
- Стили применены inline для простоты и портативности
- Компоненты полностью переиспользуемы и типобезопасны
