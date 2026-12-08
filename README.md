# MiNT Boilerplate

## Требования

- Сервер и игровой клиент MiNT Multiplayer одной версии.
- Git и Node.js (22.13+ из ветки 22 или 24+).

## Установка

Откройте терминал в папке сервера MiNT и выполните команды.

```sh
git clone https://github.com/m0l1bd3n/mint-typescript.git resources/boilerplate
cd resources/boilerplate
npm ci
npm run build
```

## Запуск в игре

1. Откройте `server.toml` в папке сервера MiNT. Если файла ещё нет, скопируйте `server.toml.example` в `server.toml`.
2. В существующих списках добавьте `"js"` в `modules` и `"boilerplate"` в `resources`. Для отдельного тестового сервера можно использовать следующие значения:

    ```toml
    modules = ["js"]
    resources = ["boilerplate"]
    ```

3. Запустите сервер из его папки и подключитесь через лаунчер MiNT.

    ```sh
    cd ../..
    ./server-core.exe
    ```

4. После спавна счётчик игроков появится в правом верхнем углу.

## Управление

| Команда                                                                 | Действие                                                   |
| ----------------------------------------------------------------------- | ---------------------------------------------------------- |
| `npm run dev`                                                           | Открыть предпросмотр интерфейса по адресу из вывода Vite   |
| `npm run build`                                                         | Собрать ресурс целиком                                     |
| `npm run build:server`, `npm run build:client`, `npm run build:browser` | Собрать одну часть ресурса                                 |
| `npm run watch:server`, `npm run watch:client`                          | Пересобирать серверную или клиентскую часть при изменениях |
| `npm run check`                                                         | Проверить типы, ESLint и форматирование                    |
| `npm run format`                                                        | Применить форматирование                                   |

Команды npm запускайте из `resources/boilerplate`. Чтобы применить изменения в игре, пересоберите ресурс. При `debug = true` на Windows выполните `restart boilerplate` в консоли MiNT. В остальных случаях перезапустите сервер.
