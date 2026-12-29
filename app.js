function safetyScore(input) {
  let score = 100;
  const notes = [];
  if (input.seed === 'yes') { score -= 70; notes.push('This page asks for a seed phrase. Do not connect your wallet.'); }
  if (input.official === 'no') { score -= 35; notes.push('This link is not from an official source. Fake mint risk is high.'); }
  if (input.official === 'unknown') { score -= 20; notes.push('Verify this link from the official project account before minting.'); }
  if (!/^https:\/\//.test(input.url || '')) { score -= 15; notes.push('Use only a secure https mint link.'); }
  if (Number(input.amount) > 100) { score -= 15; notes.push('This amount is large for a first mint. Use cooling off time and start smaller.'); }
  if (score < 0) score = 0;
  return { score, notes };
}
function riskLevel(score) {
  if (score >= 80) return 'Low Risk';
  if (score >= 50) return 'Medium Risk';
  return 'High Risk';
}
if (typeof document !== 'undefined') {
  document.getElementById('checkBtn').addEventListener('click', () => {
    const loading = document.getElementById('loading');
    const content = document.getElementById('resultContent');
    loading.style.display = 'block';
    content.style.display = 'none';
    setTimeout(() => {
      const result = safetyScore({
        url: document.getElementById('url').value,
        seed: document.getElementById('seed').value,
        official: document.getElementById('official').value,
        amount: document.getElementById('amount').value
      });
      const notes = result.notes.length ? result.notes : ['Basic safety checks passed.', 'Start with a small amount and keep your main wallet separate.'];
      content.innerHTML = '<div class="eyebrow">Safety Result</div><div class="result-score">' + result.score + ' / 100</div><div class="risk">' + riskLevel(result.score) + '</div><p class="muted">Recommended next steps:</p><ul>' + notes.map(n => '<li>' + n + '</li>').join('') + '</ul>';
      loading.style.display = 'none';
      content.style.display = 'block';
    }, 900);
  });
}
if (typeof module !== 'undefined') module.exports = { safetyScore, riskLevel };

const translations = {
  en: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart is a beginner friendly NFT safety product that helps new users verify mint links, protect their wallet and make calmer spending decisions before real money is involved.', start: 'Start Safety Check', explore: 'Explore Features' },
  bn: { badge: 'English main · Sob desher language · Bangladesh theke banano', lead: 'SafeStart holo beginner der jonno NFT safety product, jekhane mint link verify, wallet safety ar shanto bhabe spending decision neya jay.', start: 'Safety Check Suru Koro', explore: 'Features Dekho' },
  hi: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart beginners ke liye NFT safety product hai jo mint link verify karne, wallet safe rakhne aur samajhdari se spending decision lene me madad karta hai.', start: 'Safety Check Shuru Karein', explore: 'Features Dekhein' },
  ur: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart beginners ke liye NFT safety product hai jo mint link verify karne, wallet safe rakhne aur behtar spending decision lene me madad karta hai.', start: 'Safety Check Shuru Karein', explore: 'Features Dekhein' },
  ar: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart is a beginner friendly NFT safety product for verifying mint links and protecting wallets.', start: 'Start Safety Check', explore: 'Explore Features' },
  es: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart ayuda a los principiantes a verificar enlaces NFT, proteger su billetera y gastar con calma.', start: 'Iniciar revisión', explore: 'Ver funciones' },
  fr: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart aide les débutants à vérifier les liens NFT, protéger leur portefeuille et dépenser calmement.', start: 'Commencer le contrôle', explore: 'Voir les fonctions' },
  pt: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart ajuda iniciantes a verificar links NFT, proteger a carteira e gastar com calma.', start: 'Iniciar verificação', explore: 'Ver recursos' },
  id: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart membantu pemula memeriksa tautan NFT, melindungi dompet, dan belanja dengan tenang.', start: 'Mulai Cek Keamanan', explore: 'Lihat Fitur' },
  tr: { badge: 'English first · Global languages · Built in Bangladesh', lead: 'SafeStart, yeni başlayanların NFT bağlantılarını doğrulamasına ve cüzdanını korumasına yardımcı olur.', start: 'Güvenlik Kontrolünü Başlat', explore: 'Özellikleri Gör' }
};
if (typeof document !== 'undefined') {
  const select = document.getElementById('language');
  if (select) select.addEventListener('change', () => {
    const dict = translations[select.value] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => { const key = el.getAttribute('data-i18n'); if (dict[key]) el.textContent = dict[key]; });
  });
}
