"""Phishing recognition quiz — scenarios for social engineering awareness."""

from typing import TypedDict


class QuestionInternal(TypedDict):
    id: int
    channel: str
    from_label: str
    body: str
    is_phishing: bool
    explanation: str


QUESTIONS: list[QuestionInternal] = [
    {
        "id": 1,
        "channel": "E-posta",
        "from_label": "guvenlik@banka-dogrulama.xyz",
        "body": (
            "Sayın müşterimiz, hesabınız şüpheli işlem nedeniyle askıya alındı. "
            "24 saat içinde şifrenizi doğrulamazsanız hesap kapatılacaktır: "
            "http://banka-dogrulama.xyz/giris"
        ),
        "is_phishing": True,
        "explanation": "Aciliyet baskısı, resmi olmayan alan adı (.xyz) ve şifre isteyen link tipik oltalama işaretleridir.",
    },
    {
        "id": 2,
        "channel": "SMS",
        "from_label": "+90 5XX XXX XX XX",
        "body": (
            "Kargonuz dağıtımda. Teslimat ücreti 12 TL. Ödeme için linke tıklayın: "
            "bit.ly/kargo-odeme-2024"
        ),
        "is_phishing": True,
        "explanation": "Beklenmeyen kargo SMS'i ve kısa link (bit.ly) sık kullanılan oltalama yöntemleridir.",
    },
    {
        "id": 3,
        "channel": "E-posta",
        "from_label": "ogretim.gorevlisi@universite.edu.tr",
        "body": (
            "Merhaba, yarınki Bilgi Sistemleri dersi saat 14:00'te A-201 salonunda yapılacak. "
            "Proje sunum slaytlarınızı hazırlayın."
        ),
        "is_phishing": False,
        "explanation": "Üniversite domain'i, kişisel baskı veya şifre/link talebi yok — normal akademik iletişim.",
    },
    {
        "id": 4,
        "channel": "WhatsApp",
        "from_label": "Bilinmeyen numara",
        "body": (
            "Tebrikler! Çekilişimizi kazandınız. iPhone 15 almak için kimlik fotoğrafınızı "
            "ve banka bilgilerinizi bu numaraya gönderin."
        ),
        "is_phishing": True,
        "explanation": "Beklenmeyen ödül, kimlik ve banka bilgisi talebi açık sosyal mühendislik örneğidir.",
    },
    {
        "id": 5,
        "channel": "E-posta",
        "from_label": "no-reply@accounts.google.com",
        "body": (
            "Google Hesabınızda yeni bir cihazdan oturum açıldı. Bu siz değilseniz "
            "Google Hesap güvenlik sayfasından oturumu sonlandırın. (Google uygulamasından kontrol edin.)"
        ),
        "is_phishing": False,
        "explanation": "Doğrudan link yerine resmi uygulama yönlendirmesi daha güvenilir; yine de linke tıklamadan uygulamadan doğrulayın.",
    },
    {
        "id": 6,
        "channel": "E-posta",
        "from_label": "destek@micros0ft.com",
        "body": (
            "Microsoft hesabınızın süresi doldu. Hemen yenilemek için Office lisans anahtarınızı "
            "ve şifrenizi yanıtlayın."
        ),
        "is_phishing": True,
        "explanation": "Alan adında '0' (sıfır) kullanımı (micros0ft) ve e-posta yanıtıyla şifre isteme oltalama göstergesidir.",
    },
]


def get_questions_for_client() -> list[dict]:
    """Return scenarios without answers (client cannot cheat from network tab easily)."""
    return [
        {
            "id": q["id"],
            "channel": q["channel"],
            "from_label": q["from_label"],
            "body": q["body"],
        }
        for q in QUESTIONS
    ]


def score_answers(answers: list[dict]) -> dict:
    """Grade user guesses and return score with explanations."""
    by_id = {q["id"]: q for q in QUESTIONS}
    results: list[dict] = []
    correct = 0

    for item in answers:
        qid = item["question_id"]
        guess = item["guess_phishing"]
        q = by_id.get(qid)
        if not q:
            continue
        is_correct = guess == q["is_phishing"]
        if is_correct:
            correct += 1
        results.append(
            {
                "question_id": qid,
                "correct": is_correct,
                "is_phishing": q["is_phishing"],
                "explanation": q["explanation"],
            }
        )

    total = len(results)
    return {
        "correct": correct,
        "total": total,
        "score_percent": round((correct / total) * 100) if total else 0,
        "results": results,
    }
