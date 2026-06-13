# Hayatımızda Şifreler (Cryptography in Our Lives)

Bilgi Sistemleri üniversite projesi — interaktif kriptografi eğitim platformu.

## Gereksinimler

- **Node.js** 18+ → [nodejs.org](https://nodejs.org/)
- **Python** 3.10+ → [python.org](https://www.python.org/downloads/)  
  Windows kurulumunda **"Add python.exe to PATH"** kutusunu işaretleyin.

## Yerel kurulum

```powershell
cd Hayatimizda-Sifreler
npm run setup
npm run dev
```

- Site: http://localhost:5173  
- API: http://127.0.0.1:8000/docs  

## Canlıya alma (Vercel + Render)

| Bileşen | Platform | Root Directory |
|---------|----------|----------------|
| Frontend | Vercel | `frontend` |
| Backend | Render | `backend` |

**Render Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

**Vercel:** `frontend/vercel.json` içindeki Render URL'ini güncelleyin.

## Video (GitHub'a gitmez)

Video dosyası büyük olduğu için `.gitignore` ile GitHub'dan hariç tutulur. Canlı sitede **Vercel Blob** veya başka CDN kullanın.

### Adımlar

1. Videoyu yerelde tutun: `frontend/public/videos/sokak-roportaji.mp4`
2. [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) veya Cloudinary'e yükleyin
3. Vercel → **Settings → Environment Variables**:

```
VITE_STREET_VIDEO_URL=https://....public.blob.vercel-storage.com/sokak-roportaji.mp4
VITE_STREET_VIDEO_POSTER=https://....public.blob.vercel-storage.com/sokak-roportaji-kapak.png
```

4. Vercel'de **Redeploy** yapın

Yerel geliştirmede env boş bırakılırsa `public/videos/` klasöründeki dosyalar kullanılır.

Kapak görseli (`sokak-roportaji-kapak.png`) küçükse GitHub'a eklenebilir; büyük videoyu eklemeyin.

## GitHub'a gitmemesi gerekenler

- `backend/venv/`, `node_modules/`, `.env`
- `frontend/public/videos/*.mp4`

## API uç noktaları

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/health` | Sağlık kontrolü |
| POST | `/api/password-strength` | Şifre gücü + kırılma süresi |
| POST | `/api/caesar` | Sezar şifresi |
| GET | `/api/phishing-game` | Phishing quiz |
| POST | `/api/phishing-game/check` | Quiz puanlama |

## Lisans

Üniversite eğitim projesi — ekip kullanımı için.
