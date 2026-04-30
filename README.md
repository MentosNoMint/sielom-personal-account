# Sielom Personal Account

Проект собран на Next.js App Router и построен вокруг виджетного ядра. Основная идея: страницы не собирают UI вручную, а описывают набор виджетов и их расположение через layout-массив. Сам виджет подключается через общий реестр и рендерится универсальным `WidgetRenderer`.

Этот README можно использовать как описание ядра при переносе механики в другой проект.

## Ключевая Идея

В проекте есть три уровня:

1. `page.tsx` описывает, какие виджеты должны быть на странице и где они стоят.
2. `WidgetGrid` принимает layout, фильтрует виджеты по роли и раскладывает их в сетке.
3. `WidgetRenderer` берет `id` виджета, находит его компонент в `WIDGET_REGISTRY` и рендерит с `settings`.

Поток данных:

```txt
src/app/(app)/*/page.tsx
  -> WidgetGrid
  -> WidgetRenderer
  -> WIDGET_REGISTRY
  -> конкретный widget component
```

## Основная Структура

```txt
src/
  app/
    (app)/
      page.tsx                 # главная страница, layout виджетов
      schedule/page.tsx        # страница расписания, layout виджетов
      performance/page.tsx     # страница успеваемости, layout виджетов
      layout.tsx               # провайдеры app-зоны: auth, role, react-query
    layout.tsx                 # root layout приложения

  features/
    workspace/
      components/
        widget-grid.tsx        # сетка и сортировка виджетов
        widget-renderer.tsx    # поиск конфига и рендер компонента
    role/
      role-provider.tsx        # проверка доступа к виджетам и маршрутам
    auth/
      auth-manager.tsx
      auth.store.ts

  widgets/
    core/
      registry.ts              # центральный реестр всех виджетов
    schedule/
      components/
      hooks/
      service.ts
      types.ts
      index.ts
    grade/
      components/
      hooks/
      service.ts
      types.ts
      index.ts
    shared/
      data-selector-widget/
      switcher-widget/
      index.ts
    tv/
    communication/
    finance/

  types/
    widget.types.ts            # базовые типы WidgetInstance и WidgetConfig
    role.types.ts              # роли и разрешенные виджеты/роуты
```

## Тип Виджета

Базовый контракт лежит в `src/types/widget.types.ts`.

```ts
export type WidgetInstance = {
  id: string;
  settings?: Record<string, string | number | object>;
  position: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
};

export type WidgetConfig = {
  id: string;
  component: ({ settings }: { settings: Record<string, string | number> }) => JSX.Element;
};
```

`WidgetInstance` описывает конкретный экземпляр виджета на странице:

- `id` - ключ виджета из реестра.
- `settings` - настройки, которые передаются внутрь компонента.
- `position.x` - стартовая колонка в сетке.
- `position.y` - порядок виджета по вертикали.
- `position.w` - ширина в колонках.
- `position.h` - высота, сейчас зарезервирована в контракте, но в `WidgetGrid` напрямую не применяется.

## Layout Через Page

Сейчас расположение виджетов задается прямо внутри `page.tsx`. Это простой и явный способ собрать страницу из готовых блоков.

Пример главной страницы:

```ts
import { WidgetGrid } from "@/features";

const DASHBOARD_LAYOUT = [
  {
    id: "current-pair",
    settings: {
      city: "Surgut",
    },
    position: {
      x: 0,
      y: 0,
      w: 12,
      h: 2,
    },
  },
  {
    id: "average-score",
    position: {
      x: 0,
      y: 1,
      w: 12,
      h: 2,
    },
  },
];

export default function Home() {
  return <WidgetGrid widgets={DASHBOARD_LAYOUT} />;
}
```

Сетка рассчитана на 12 колонок:

```ts
const COLS = 12;
```

Ширина задается через `position.w`, а смещение через `position.x`.

Примеры:

```txt
x: 0, w: 12  -> виджет на всю ширину
x: 0, w: 6   -> левая половина
x: 6, w: 6   -> правая половина
```

## WidgetGrid

`WidgetGrid` находится в `src/features/workspace/components/widget-grid.tsx`.

Его задачи:

- принять массив `WidgetInstance[]`;
- отфильтровать виджеты через `canAccessWidget`;
- отсортировать по `position.y`, затем по `position.x`;
- разложить элементы в CSS Grid;
- передать каждый элемент в `WidgetRenderer`.

Текущая механика:

```ts
const sorted = [...widgets]
  .filter((widget) => canAccessWidget(widget.id))
  .sort((a, b) => a.position.y - b.position.y || a.position.x - b.position.x);
```

Важно: сейчас `position.y` не ставит элемент в конкретную CSS grid row, а управляет порядком вывода. Это удобно для текущего простого layout. Если позже понадобится drag-and-drop или точная сетка, можно расширить `WidgetGrid` и начать применять `gridRow`.

## WidgetRenderer

`WidgetRenderer` находится в `src/features/workspace/components/widget-renderer.tsx`.

Он получает один `WidgetInstance`, ищет конфиг по `id` и рендерит компонент:

```ts
const config = getWidgetConfig(widget.id as WidgetId);
const Component = config?.component as React.ElementType | undefined;

return <Component settings={widget.settings || {}} />;
```

Если виджет не найден в реестре, показывается ошибка:

```tsx
<div className="text-red-500">Widget Error: {widget.id}</div>
```

## Реестр Виджетов

Центральный реестр лежит в `src/widgets/core/registry.ts`.

```ts
export const WIDGET_REGISTRY = {
  "current-pair": {
    config: CurrentPairWidgetConfig,
  },
  "average-score": {
    config: AverageScoreWidgetConfig,
  },
} as const;

export type WidgetId = keyof typeof WIDGET_REGISTRY;

export function getWidgetConfig(id: WidgetId) {
  return WIDGET_REGISTRY[id]?.config;
}
```

Все виджеты должны быть зарегистрированы здесь. `id` в layout должен совпадать с ключом в `WIDGET_REGISTRY` и с `id` внутри `WidgetConfig`.

## Текущие Виджеты

```txt
current-pair          # текущая пара
average-score         # средний балл
data-selector         # выбор даты
schedule-list         # список расписания
current-place         # текущее место
total-number-score    # общее число оценок/баллов
send-message-tv       # отправка сообщения на ТВ
switcher              # переключатель режима через query params
subject-list          # список предметов
periods-filter        # фильтр периодов
send-message-all      # массовая отправка сообщения
paystub               # расчетный лист
```

## Структура Модуля Виджета

Обычно виджет лежит в своем домене:

```txt
src/widgets/<domain>/
  components/
    <widget-name>/
      index.tsx
      hooks/
  hooks/
  service.ts
  types.ts
  index.ts
```

Пример:

```txt
src/widgets/schedule/
  components/
    current-pair-widget/
      index.tsx
    schedule-list-widget/
      index.tsx
  hooks/
    use-schedule.ts
  service.ts
  types.ts
  index.ts
```

Компонент виджета экспортирует конфиг:

```ts
import { WidgetConfig } from "@/types/widget.types";

const ExampleWidget = ({ settings }: { settings: Record<string, string | number> }) => {
  return <div>{settings.title}</div>;
};

export const ExampleWidgetConfig: WidgetConfig = {
  id: "example",
  component: ExampleWidget,
};
```

Доменный `index.ts` переэкспортирует виджет:

```ts
export * from "./components/example-widget";
```

После этого виджет добавляется в реестр:

```ts
import { ExampleWidgetConfig } from "@/widgets/example";

export const WIDGET_REGISTRY = {
  example: {
    config: ExampleWidgetConfig,
  },
} as const;
```

И используется на странице:

```ts
const PAGE_LAYOUT = [
  {
    id: "example",
    settings: {
      title: "Пример",
    },
    position: {
      x: 0,
      y: 0,
      w: 12,
      h: 2,
    },
  },
];
```

## Доступ По Ролям

Доступ к виджетам и маршрутам описан в `src/types/role.types.ts`.

```ts
export const ROLE_ACCESS = {
  "Студент": {
    allowedRoutes: ["/", "/schedule", "/performance"],
    allowedWidgets: ["current-pair", "average-score"],
  },
  "Преподаватель": {
    allowedRoutes: ["/", "/schedule"],
    allowedWidgets: ["current-pair", "schedule-list"],
  },
};
```

`RoleProvider` предоставляет метод `canAccessWidget`, а `WidgetGrid` использует его перед рендером. Поэтому если виджет добавлен в layout, но не добавлен в `allowedWidgets` текущей роли, он не появится на странице.

## Минимальный Набор Для Переноса Ядра

Чтобы перенести виджетную механику в другой проект, нужны эти части:

```txt
src/types/widget.types.ts
src/widgets/core/registry.ts
src/features/workspace/components/widget-grid.tsx
src/features/workspace/components/widget-renderer.tsx
```

Если нужен ролевой доступ:

```txt
src/features/role/role-provider.tsx
src/types/role.types.ts
```

Если ролевой доступ не нужен, можно упростить `WidgetGrid` и убрать фильтрацию:

```ts
const sorted = [...widgets].sort(
  (a, b) => a.position.y - b.position.y || a.position.x - b.position.x,
);
```

## Как Добавить Новый Виджет

1. Создать папку виджета в нужном домене:

```txt
src/widgets/<domain>/components/<name>-widget/index.tsx
```

2. Создать компонент и экспортировать `WidgetConfig`.

3. Добавить экспорт в `src/widgets/<domain>/index.ts`.

4. Добавить конфиг в `src/widgets/core/registry.ts`.

5. Добавить `id` виджета в `allowedWidgets`, если используется ролевой доступ.

6. Добавить виджет в layout нужной страницы.

## Текущие Ограничения

- Layout пока хранится прямо в `page.tsx`.
- `position.y` используется для сортировки, а не для жесткой CSS grid row.
- `position.h` пока не влияет на высоту.
- `settings` типизированы обобщенно, поэтому конкретные виджеты сами уточняют тип настроек.
- `WidgetRenderer` приводит `widget.id` к `WidgetId`, потому что layout пока не типизирован строго во всех страницах.

## Возможное Развитие

Следующие шаги, если ядро будет развиваться:

- вынести layout страниц в отдельные config-файлы;
- строго типизировать `settings` для каждого `WidgetId`;
- начать применять `gridRow` и `position.h`;
- добавить drag-and-drop и сохранение layout на сервере;
- сделать отдельный пакет с ядром виджетов;
- добавить fallback/loading/error контракты на уровне `WidgetConfig`.

## Запуск

```bash
npm install
npm run dev
```

После запуска приложение доступно по адресу:

```txt
http://localhost:3000
```
