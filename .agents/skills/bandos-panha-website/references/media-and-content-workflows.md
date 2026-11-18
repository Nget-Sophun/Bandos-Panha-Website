# Media & Content Management

This reference covers digital asset storage, media delivery, content lifecycles, and bilingual (English & Khmer) content workflows in the **Bandos Panha School Website**.

---

## Media Storage Drivers

The application supports two interchangeable storage backends controlled by the `UPLOAD_STORAGE` environment variable in `.env`:

```env
# Option 1: Local Filesystem (Default for local development)
UPLOAD_STORAGE="local"
LOCAL_UPLOAD_DIR=".media/uploads"

# Option 2: S3-Compatible Object Storage (DigitalOcean Spaces, AWS S3, MinIO)
UPLOAD_STORAGE="spaces"
SPACES_ENDPOINT="https://sgp1.digitaloceanspaces.com"
SPACES_BUCKET="bandos-panha-media"
SPACES_REGION="sgp1"
SPACES_KEY_PREFIX="uploads"
SPACES_ACCESS_KEY_ID="your-access-key"
SPACES_SECRET_ACCESS_KEY="your-secret-key"
```

The storage logic is centralized in `src/lib/media/media-storage.ts` using `@aws-sdk/client-s3` for object storage and Node.js `fs/promises` for local storage.

---

## Dynamic Media Delivery (`/api/media/[mediaId]`)

> [!CAUTION]
> Never serve uploaded assets directly from the `public/` directory or direct disk paths.

All uploaded media items are referenced by their UUID in the database and served dynamically through:
```text
/api/media/[mediaId]
```

### Why this route is required:
1. **Access Control**: Validates whether the media status is `APPROVED` or if an authenticated admin is previewing draft assets.
2. **Cache Headers**: Implements HTTP `ETag`, `Last-Modified`, and `Cache-Control` (`public, max-age=31536000, immutable` for approved media).
3. **Driver Abstraction**: Decouples the client UI from knowing whether the file lives on local disk, MinIO, or DigitalOcean Spaces.

---

## File Upload Constraints

| Media Type | Allowed Extensions / MIME | Max Size |
| :--- | :--- | :--- |
| **Images** | JPEG (`.jpg`, `.jpeg`), PNG (`.png`), WebP (`.webp`), GIF (`.gif`), AVIF (`.avif`) | **8 MB** |
| **Documents** | PDF (`.pdf`) | **15 MB** |

Upload validation occurs in `src/lib/media/media-storage.ts`. Any payload exceeding these limits or with unsupported MIME types will be rejected with an HTTP 400 error.

---

## Content Status Lifecycle

All major dynamic entities (`NewsArticle`, `CalendarEvent`, `Campus`, `Program`, `Staff`, `Policy`) implement the `ContentStatus` enum:

```mermaid
stateDiagram-v2
    [*] --> DRAFT : Create item
    DRAFT --> REVIEW : Submit for review
    REVIEW --> PUBLISHED : Approved by admin
    REVIEW --> DRAFT : Request changes
    PUBLISHED --> ARCHIVED : Expired or superseded
    ARCHIVED --> DRAFT : Restore to draft
```

- **`DRAFT`**: Visible only to content editors in `/admin`.
- **`REVIEW`**: Ready for editorial review.
- **`PUBLISHED`**: Rendered on the public website.
- **`ARCHIVED`**: Preserved for historical/audit purposes; hidden from the public site.

---

## Bilingual (Khmer & English) Workflows

The website provides comprehensive support for **Khmer (`km`)** and **English (`en`)**.

### 1. Static UI Strings
Static UI copy (navigation labels, button texts, footer copyright) is defined in:
```text
src/i18n/public-site-translations.ts
```
The active language state is maintained by `LanguageProvider` (`src/components/LanguageProvider.tsx`) and toggled via `LanguageSwitcher.tsx`.

### 2. Dynamic Database Content
Content tables store both English and Khmer values:
- `title` (English) vs `titleKh` (Khmer)
- `description` (English) vs `descriptionKh` (Khmer)
- `content` (English) vs `contentKh` (Khmer)
- `slug` (English) vs `slugKh` (Khmer)

### 3. Admin Translation Component
When building or updating admin forms, use:
```tsx
import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
```
This component renders side-by-side or tabbed inputs for English and Khmer fields, ensuring translators can preview both locales simultaneously.
