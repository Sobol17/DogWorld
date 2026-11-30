# DogWorld

DogWorld — проект мобильного приложения приюта «Собачий мир». В репозитории есть мобильные макеты, интерактивное превью уведомлений и запускаемый Expo-каркас. Стартовый маршрут показывает «DogWorld · Bootstrap» после загрузки Geologica. Продуктовые сценарии описаны в [техническом плане](tech.md).

## Локальный запуск на iOS

Потребуются macOS, Node.js 24, pnpm 10.11.0, Xcode с установленным iOS-симулятором и CocoaPods. Из корня репозитория выполните:

```sh
pnpm install --frozen-lockfile
pnpm --filter @dogworld/mobile run ios --device
```

Выберите iPhone-симулятор. При первом запуске Expo генерирует нативный проект, устанавливает pods, собирает development build и запускает Metro. Нажмите **Continue** в приветственном окне Expo Dev Client. Локальная сборка называется **DogWorld Dev**, её идентификатор — `dev.dogworld.mobile`.

Для следующего запуска уже установленной сборки достаточно запустить Metro и нажать `i` в его терминале:

```sh
pnpm --filter @dogworld/mobile start
```

Из корня доступны `pnpm lint` (Biome), `pnpm typecheck` (TypeScript) и `pnpm build` (экспорт iOS-бандла).

Начните с [карты проекта](PROJECT_MAP.md). В ней собраны разделы [мобильного макета Pencil](DogWorld%20Mobile.pen), материалы дизайна и инструкции по каждому приложению и пакету.

[Посмотреть основные экраны](design-assets/previews/mobile-brand-preview.png) · [Открыть превью уведомлений](design-assets/previews/notifications-preview.html)
