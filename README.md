# Books API

تطبيق بسيط لإدارة الكتب يعمل كـ REST API ويعيد JSON، مبني بـ **Node.js + Express + TypeScript**.
الهدف من الوظيفة التدرّب على مبدأ الطبقات (Layers) والتكامل المستمر (CI) وDocker.

## البنية (Layered Architecture)

```
HTTP Request → Controller → Service → Repository → List (in-memory)
```

| الطبقة | الصنف | المسؤولية |
|---|---|---|
| العرض | `BookController` | يستقبل طلب HTTP ويمرره للـ Service فقط |
| المنطق | `BookService` | قواعد العمل والتحقق |
| البيانات | `InMemoryBookRepository` | تخزين الكتب في قائمة داخل الذاكرة |

- الربط بين الطبقات يتم عبر الـ Interfaces: `IBookService` و `IBookRepository`.
- الاعتمادية تُحقن عبر الـ constructor (Dependency Injection).
- الـ Controller لا يصل إلى الـ Repository مباشرة.
- الربط الفعلي للأصناف يتم في مكان واحد فقط: `src/app.ts`.

```
src/
├── models/book.ts
├── errors/errors.ts
├── repositories/
│   ├── book.repository.interface.ts
│   └── in-memory-book.repository.ts
├── services/
│   ├── book.service.interface.ts
│   └── book.service.ts
├── controllers/book.controller.ts
└── app.ts
```

## الـ API

الكتاب `Book`: `id`, `title`, `author`, `isbn`, `publishedYear`

| الطلب | المسار | الوصف | النتيجة |
|---|---|---|---|
| GET | `/api/books` | عرض كل الكتب | 200 |
| POST | `/api/books` | إضافة كتاب | 201، أو 400 إذا العنوان أو المؤلف فارغ |
| DELETE | `/api/books/{id}` | حذف كتاب | 204، أو 404 إذا غير موجود |

## التشغيل عبر Docker

المتطلبات: Docker Desktop.

```bash
docker compose up --build
```

يعمل التطبيق على: `http://localhost:3000`

للإيقاف:

```bash
docker compose down
```

## التشغيل محلياً (بدون Docker)

المتطلبات: Node.js 22

```bash
npm ci
npm run build
npm start
```

أو للتطوير مع إعادة التشغيل التلقائي: `npm run dev`

## تجربة الـ API

```bash
# إضافة كتاب
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code","author":"Robert Martin","isbn":"9780132350884","publishedYear":2008}'

# عرض كل الكتب
curl http://localhost:3000/api/books

# حذف كتاب
curl -X DELETE http://localhost:3000/api/books/1
```

على Windows PowerShell استخدم `curl.exe` بدل `curl`.

## التكامل المستمر (CI)

ملف الـ workflow: `.github/workflows/ci.yml`

يعمل عند كل Push وينفذ: تثبيت الحزم (`npm ci`) ثم بناء المشروع (`npm run build`).