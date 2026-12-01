# Hono TypeScript ESM Template

Template API production-ready sử dụng **Hono**, **TypeScript** (native ESM), **OpenAPI 3.1 + Swagger UI**, **Zod validation**, **Pino structured logging**, **Rate Limiting**, và quy trình kiểm soát chất lượng code tự động (ESLint, Prettier, Husky, Commitlint).

## Tech Stack

| Công nghệ                      | Phiên bản (`package.json`) | Vai trò                                                    |
| ------------------------------ | -------------------------- | ---------------------------------------------------------- |
| `hono`                         | `^4.13.23`                 | Web framework siêu nhẹ, chuẩn Web Standard                 |
| `@hono/node-server`            | `^2.1.11`                  | Node.js HTTP server adapter cho Hono                       |
| `@hono/zod-openapi`            | `^1.6.3`                   | `OpenAPIHono` & `createRoute` sinh OpenAPI 3.1 từ Zod      |
| `@hono/swagger-ui`             | `^0.6.2`                   | Giao diện Swagger UI tương tác tại `/docs`                 |
| `zod`                          | `^4.6.7`                   | Runtime validation & type inference (env, DTO)             |
| `hono-rate-limiter`            | `^0.5.4`                   | Giới hạn tần suất request (Rate Limiting)                  |
| `pino`                         | `^10.4.0`                  | Structured JSON logger hiệu năng cao                       |
| `pino-pretty`                  | `^13.2.0`                  | Format log dễ đọc trong môi trường `development`           |
| `dotenv`                       | `^18.0.10`                 | Nạp biến môi trường từ `.env`                              |
| `typescript`                   | `^6.0.3`                   | Kiểm tra kiểu tĩnh (`strict` + `noUncheckedIndexedAccess`) |
| `tsx`                          | `^4.23.15`                 | Chạy TypeScript ESM trực tiếp & watch mode khi dev         |
| `tsup`                         | `^9.0.0`                   | Đóng gói ESM bundle + `.d.ts` vào `dist/`                  |
| `@types/node`                  | `^26.6.11`                 | Type definitions cho Node.js                               |
| `eslint` / `typescript-eslint` | `^10.16.0` / `^8.74.0`     | Linting chuẩn ESM + TypeScript                             |
| `prettier`                     | `^3.10.1`                  | Tự động format code thống nhất                             |
| `husky` / `lint-staged`        | `^9.1.7` / `^17.6.3`       | Git hooks chạy `lint-staged` trước khi commit              |
| `@commitlint/cli`              | `^21.3.0`                  | Kiểm tra chuẩn Conventional Commits                        |

## Yêu cầu hệ thống

- **Node.js**: `>= 22.x` (xem `.nvmrc`)
- **npm**: `>= 10.x`
- **Git**: Đã khởi tạo trong thư mục dự án để kích hoạt Husky hooks

## Quick Start

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file .env từ mẫu (nếu chưa có)
cp .env.example .env

# 3. Chạy development server (hot-reload với tsx watch)
npm run dev
```

> **Lưu ý trên Windows PowerShell**: Nếu PowerShell chặn `npm.ps1` do ExecutionPolicy, hãy dùng `npm.cmd` và `npx.cmd` (ví dụ: `npm.cmd run dev`).

Sau khi khởi động:

- **Health Check**: `http://localhost:3000/api/health`
- **Swagger UI**: `http://localhost:3000/docs`
- **OpenAPI 3.1 JSON**: `http://localhost:3000/docs-json`

Build và chạy production:

```bash
npm run type-check
npm run lint
npm run build
npm run start
```

## Biến môi trường (`.env`)

Tất cả biến môi trường được validate fail-fast tại [src/config/env.ts](src/config/env.ts):

| Biến                   | Mặc định                | Mô tả                                                                                   |
| ---------------------- | ----------------------- | --------------------------------------------------------------------------------------- |
| `NODE_ENV`             | `development`           | Môi trường chạy (`development` \| `production` \| `test`)                               |
| `PORT`                 | `3000`                  | Cổng lắng nghe HTTP server                                                              |
| `APP_NAME`             | `Hono Template API`     | Tên ứng dụng hiển thị trên Swagger UI & log                                             |
| `APP_VERSION`          | `1.0.0`                 | Phiên bản API                                                                           |
| `APP_URL`              | `http://localhost:3000` | Base URL hiển thị trong OpenAPI server spec                                             |
| `API_PREFIX`           | `/api`                  | Tiền tố chung cho toàn bộ API routes                                                    |
| `SWAGGER_PATH`         | `/docs`                 | Đường dẫn truy cập Swagger UI                                                           |
| `CORS_ORIGIN`          | `*`                     | Origin cho phép CORS (`*` hoặc danh sách phân tách dấu phẩy)                            |
| `LOG_LEVEL`            | `info`                  | Mức log Pino (`fatal` \| `error` \| `warn` \| `info` \| `debug` \| `trace` \| `silent`) |
| `RATE_LIMIT_WINDOW_MS` | `60000`                 | Cửa sổ thời gian rate limit (ms)                                                        |
| `RATE_LIMIT_MAX`       | `100`                   | Số request tối đa mỗi client trong 1 cửa sổ                                             |

## Kiến trúc thư mục & Quy tắc phân lớp

Dự án áp dụng mô hình **Thin Controllers/Routes + Feature-Based Hybrid** với native ESM (`"type": "module"`):

```text
hono_template/
├── .github/
│   └── pull_request_template.md
├── .husky/
│   ├── commit-msg
│   └── pre-commit
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── src/
│   ├── common/
│   │   ├── errors/          # AppError, onError, notFound, openApiDefaultHook
│   │   ├── middlewares/     # X-Request-ID, CORS, secureHeaders, rateLimiter, Pino HTTP logger
│   │   ├── responses/       # Unified response wrapper { success, data, message, timestamp }
│   │   ├── swagger/         # OpenAPI 3.1 (/docs-json) & Swagger UI (/docs) + Bearer JWT scheme
│   │   └── types/           # AppEnv / Context variables typing
│   ├── config/
│   │   └── env.ts           # Nạp dotenv & validate fail-fast bằng Zod
│   ├── modules/
│   │   ├── health/          # GET /api/health
│   │   └── example/         # CRUD đầy đủ: routes, controller, service, schema, types
│   ├── utils/
│   │   └── logger.ts        # Pino logger instance
│   ├── app.ts               # Khởi tạo OpenAPIHono, gắn middlewares, Swagger & mount modules
│   └── index.ts             # Entry point (@hono/node-server + graceful shutdown SIGINT/SIGTERM)
├── AGENTS.md                # Quy chuẩn kiến trúc cho AI coding agents
├── CLAUDE.md                # Tham chiếu @AGENTS.md
├── commitlint.config.js     # Cấu hình Conventional Commits (ESM)
├── eslint.config.mjs        # ESLint Flat Config
├── tsconfig.json            # TypeScript strict + NodeNext + @/* path alias
└── package.json
```

### Quy tắc phân lớp bắt buộc

1. **Routes (`*.routes.ts`)**: Chỉ khai báo `OpenAPIHono` và map `createRoute` tới controller.
2. **Schemas (`*.schema.ts`)**: Định nghĩa Zod OpenAPI schemas, DTO và `createRoute` (mọi endpoint bắt buộc có schema OpenAPI).
3. **Controllers (`*.controller.ts`)**: Mỏng (thin), chỉ trích xuất dữ liệu đã validate (`c.req.valid(...)`), gọi service và trả về qua `ok()` / `created()`.
4. **Services (`*.service.ts`)**: Chứa toàn bộ business logic, ném `AppError` (hoặc subclass như `NotFoundError`, `ConflictError`) khi có lỗi nghiệp vụ.
5. **No CommonJS legacy**: Tuyệt đối không dùng `require`, `module.exports`, `__dirname`, `__filename`.

## Scripts

| Script       | Lệnh                                           | Mô tả                                            |
| ------------ | ---------------------------------------------- | ------------------------------------------------ |
| `dev`        | `tsx watch src/index.ts`                       | Khởi động server development với hot-reload      |
| `build`      | `tsup src/index.ts --format esm --dts --clean` | Build ESM bundle & type declarations vào `dist/` |
| `start`      | `node dist/index.js`                           | Chạy bản build production                        |
| `type-check` | `tsc --noEmit`                                 | Kiểm tra type toàn bộ dự án                      |
| `lint`       | `eslint .`                                     | Kiểm tra quy chuẩn code bằng ESLint              |
| `format`     | `prettier --write .`                           | Format code toàn dự án bằng Prettier             |
| `prepare`    | `husky \|\| true`                              | Cài đặt Git hooks khi `npm install`              |

## Quy chuẩn Git Commit

Dự án sử dụng **Husky + Commitlint** theo chuẩn **Conventional Commits**:

```text
<type>(<scope>): <subject>
```

Các `type` hợp lệ: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Ví dụ:

- `feat(example): add pagination to list endpoint`
- `fix(middleware): allow swagger-ui cdn scripts in csp`
- `chore(deps): update hono to latest`
