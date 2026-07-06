function initializeReplyGenerator() {
  const form = document.getElementById("replyForm");
  const reviewText = document.getElementById("reviewText");
  const reviewRating = document.getElementById("reviewRating");
  const replyTone = document.getElementById("replyTone");
  const replyLanguage = document.getElementById("replyLanguage");
  const businessType = document.getElementById("businessType");
  const resultTitle = document.getElementById("resultTitle");
  const replyResult = document.getElementById("replyResult");
  const copyButton = document.getElementById("copyReply");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const generatedReply = generateReply({
      review: reviewText.value.trim(),
      rating: Number(reviewRating.value),
      tone: replyTone.value,
      language: replyLanguage.value,
      businessType: businessType.value.trim()
    });

    resultTitle.textContent = "Draft ready";
    replyResult.textContent = generatedReply;
  });

  copyButton.addEventListener("click", async () => {
    const text = replyResult.textContent.trim();

    if (!text || text === "Paste a review and generate a professional response.") {
      return;
    }

    await navigator.clipboard.writeText(text);

    copyButton.textContent = "Copied";
    setTimeout(() => {
      copyButton.textContent = "Copy";
    }, 1400);
  });
}

function generateReply({ review, rating, tone, language, businessType }) {
  const business = businessType || (language === "de" ? "unser Unternehmen" : "our business");

  if (!review) {
    return language === "de"
      ? "Bitte füge zuerst eine Kundenbewertung ein."
      : "Please paste a customer review first.";
  }

  if (language === "de") {
    return generateGermanReply({ rating, tone, business });
  }

  return generateEnglishReply({ rating, tone, business });
}

function generateGermanReply({ rating, tone, business }) {
  if (rating <= 2) {
    if (tone === "short") {
      return `Vielen Dank für Ihr Feedback. Es tut uns leid, dass Ihre Erfahrung mit ${business} nicht Ihren Erwartungen entsprochen hat. Wir nehmen Ihre Rückmeldung ernst und möchten daraus lernen.`;
    }

    return `Vielen Dank, dass Sie sich die Zeit genommen haben, uns Ihr Feedback zu geben. Es tut uns leid, dass Ihre Erfahrung mit ${business} nicht so verlaufen ist, wie Sie es erwartet haben. Wir nehmen Ihre Rückmeldung sehr ernst und möchten besser verstehen, was passiert ist. Bitte kontaktieren Sie uns direkt, damit wir eine passende Lösung finden können.`;
  }

  if (rating === 3) {
    return `Vielen Dank für Ihre ehrliche Bewertung. Wir freuen uns über Ihr Feedback und nehmen Ihre Hinweise ernst. Unser Ziel ist es, den Service bei ${business} stetig zu verbessern, damit Ihr nächster Besuch noch angenehmer wird.`;
  }

  if (tone === "friendly" || tone === "warm") {
    return `Vielen Dank für Ihre tolle Bewertung! Es freut uns sehr, dass Sie mit ${business} zufrieden waren. Ihr Feedback bedeutet uns viel und motiviert uns, weiterhin unser Bestes zu geben. Wir freuen uns darauf, Sie bald wieder begrüßen zu dürfen.`;
  }

  if (tone === "short") {
    return `Vielen Dank für Ihre positive Bewertung. Wir freuen uns sehr, dass Sie mit ${business} zufrieden waren.`;
  }

  return `Vielen Dank für Ihre freundliche Bewertung. Wir freuen uns sehr, dass Sie eine positive Erfahrung mit ${business} gemacht haben. Ihr Feedback ist uns wichtig und hilft uns, unseren Service weiterhin auf einem hohen Niveau zu halten.`;
}

function generateEnglishReply({ rating, tone, business }) {
  if (rating <= 2) {
    if (tone === "short") {
      return `Thank you for your feedback. We are sorry that your experience with ${business} did not meet your expectations. We take this seriously and appreciate the chance to improve.`;
    }

    return `Thank you for taking the time to share your feedback. We are sorry to hear that your experience with ${business} did not meet your expectations. We take your comments seriously and would appreciate the opportunity to understand what happened and find a suitable solution. Please contact us directly so we can look into this properly.`;
  }

  if (rating === 3) {
    return `Thank you for your honest review. We appreciate your feedback and will use it to continue improving the experience at ${business}. We hope to provide an even better experience next time.`;
  }

  if (tone === "friendly" || tone === "warm") {
    return `Thank you so much for your kind review! We are really happy to hear that you had a positive experience with ${business}. Your feedback means a lot to us, and we look forward to welcoming you again soon.`;
  }

  if (tone === "short") {
    return `Thank you for your positive review. We are glad you had a good experience with ${business}.`;
  }

  return `Thank you for your kind review. We are pleased to hear that you had a positive experience with ${business}. Your feedback is important to us and helps us continue providing a high standard of service.`;
}
