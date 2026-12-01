## Mô tả thay đổi (Description)

<!-- Mô tả ngắn gọn những gì PR này thay đổi và lý do -->

## Loại thay đổi (Type of Change)

- [ ] `feat`: Tính năng mới
- [ ] `fix`: Sửa lỗi
- [ ] `refactor`: Tái cấu trúc code (không thay đổi hành vi)
- [ ] `docs`: Cập nhật tài liệu
- [ ] `chore`: Cấu hình, build, dependencies

## Checklist kiểm tra

- [ ] `npm run type-check` pass không lỗi
- [ ] `npm run lint` pass không lỗi
- [ ] `npm run build` thành công
- [ ] Mọi endpoint mới đều có `createRoute` + Zod OpenAPI schema
- [ ] Không sử dụng CommonJS (`require`, `module.exports`, `__dirname`)
