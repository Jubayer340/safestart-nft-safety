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
        seed: document.querySelector('input[name="seed"]:checked').value,
        official: document.querySelector('input[name="official"]:checked').value,
        amount: document.getElementById('amount').value
      });
      const notes = result.notes.length ? result.notes : ['Basic safety checks passed.', 'Start with a small amount and keep your main wallet separate.'];
      const level = riskLevel(result.score);
      const cls = result.score >= 80 ? 'risk-low' : result.score >= 50 ? 'risk-medium' : 'risk-high';
      content.innerHTML = '<div class="eyebrow">Safety Result</div><div class="result-score score-pop"><span id="scoreNum">0</span> / 100</div><div class="risk ' + cls + '">' + level + '</div><p class="muted">Recommended next steps:</p><ul>' + notes.map(n => '<li>' + n + '</li>').join('') + '</ul>';
      let current = 0; const target = result.score; const timer = setInterval(() => { current += Math.max(1, Math.ceil(target / 28)); if (current >= target) { current = target; clearInterval(timer); } const el = document.getElementById('scoreNum'); if (el) el.textContent = current; }, 28);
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

// Full page language and scroll animation
const pageTranslations = {
  bn:{features:'Features',safetyCheck:'Safety Check',roadmap:'Roadmap',faq:'Prosno',featuresTitle:'Prothom mint er age beginner er ja ja dorkar',tryTitle:'Product experience try koro',howTitle:'Confusion theke confident first mint',whyTitle:'Risk er muhurte safety education',roadmapTitle:'Public proof theke complete safety product',faqTitle:'Sadharon prosno',ctaTitle:'Prothom transaction er age trust banao'},
  hi:{features:'Features',safetyCheck:'Safety Check',roadmap:'Roadmap',faq:'Sawal',featuresTitle:'Pehle mint se pehle beginner ko jo chahiye',tryTitle:'Product experience try karein',howTitle:'Confusion se confident first mint tak',whyTitle:'Risk ke samay safety education',roadmapTitle:'Public proof se complete safety product tak',faqTitle:'Aam sawal',ctaTitle:'Pehle transaction se pehle trust banayein'},
  ur:{features:'Features',safetyCheck:'Safety Check',roadmap:'Roadmap',faq:'Sawal',featuresTitle:'Pehle mint se pehle beginner ko jo chahiye',tryTitle:'Product experience try karein',howTitle:'Confusion se confident first mint tak',whyTitle:'Risk ke waqt safety education',roadmapTitle:'Public proof se complete safety product tak',faqTitle:'Aam sawal',ctaTitle:'Pehle transaction se pehle trust banayein'},
  ar:{features:'المزايا',safetyCheck:'فحص الأمان',roadmap:'خارطة الطريق',faq:'الأسئلة',featuresTitle:'كل ما يحتاجه المبتدئ قبل أول سك',tryTitle:'جرّب تجربة المنتج',howTitle:'من الارتباك إلى أول سك بثقة',whyTitle:'تعليم الأمان في لحظة الخطر',roadmapTitle:'من إثبات عام إلى منتج أمان كامل',faqTitle:'أسئلة شائعة',ctaTitle:'ابنِ الثقة قبل أول معاملة'},
  es:{features:'Funciones',safetyCheck:'Revisión de seguridad',roadmap:'Ruta',faq:'Preguntas',featuresTitle:'Todo lo que un principiante necesita antes del primer mint',tryTitle:'Prueba la experiencia del producto',howTitle:'De la confusión al primer mint con confianza',whyTitle:'Educación de seguridad en el momento de riesgo',roadmapTitle:'De prueba pública a producto completo de seguridad',faqTitle:'Preguntas frecuentes',ctaTitle:'Crea confianza antes de la primera transacción'},
  fr:{features:'Fonctions',safetyCheck:'Contrôle de sécurité',roadmap:'Feuille de route',faq:'Questions',featuresTitle:'Tout ce qu’il faut avant le premier mint',tryTitle:'Essayez l’expérience produit',howTitle:'De la confusion au premier mint en confiance',whyTitle:'Éducation sécurité au moment du risque',roadmapTitle:'De la preuve publique au produit complet',faqTitle:'Questions fréquentes',ctaTitle:'Créez la confiance avant la première transaction'},
  pt:{features:'Recursos',safetyCheck:'Verificação de segurança',roadmap:'Roteiro',faq:'Perguntas',featuresTitle:'Tudo que um iniciante precisa antes do primeiro mint',tryTitle:'Teste a experiência do produto',howTitle:'Da confusão ao primeiro mint com confiança',whyTitle:'Educação de segurança no momento de risco',roadmapTitle:'Da prova pública ao produto completo',faqTitle:'Perguntas frequentes',ctaTitle:'Crie confiança antes da primeira transação'},
  id:{features:'Fitur',safetyCheck:'Cek Keamanan',roadmap:'Roadmap',faq:'FAQ',featuresTitle:'Semua yang pemula butuhkan sebelum mint pertama',tryTitle:'Coba pengalaman produk',howTitle:'Dari bingung menjadi mint pertama yang percaya diri',whyTitle:'Edukasi keamanan saat risiko',roadmapTitle:'Dari bukti publik menjadi produk keamanan lengkap',faqTitle:'Pertanyaan umum',ctaTitle:'Bangun kepercayaan sebelum transaksi pertama'},
  tr:{features:'Özellikler',safetyCheck:'Güvenlik Kontrolü',roadmap:'Yol Haritası',faq:'SSS',featuresTitle:'İlk mint öncesi yeni başlayanların ihtiyacı olan her şey',tryTitle:'Ürün deneyimini deneyin',howTitle:'Karışıklıktan güvenli ilk mint’e',whyTitle:'Risk anında güvenlik eğitimi',roadmapTitle:'Herkese açık kanıttan tam güvenlik ürününe',faqTitle:'Sık sorulan sorular',ctaTitle:'İlk işlemden önce güven oluşturun'},
  zh:{features:'功能',safetyCheck:'安全检查',roadmap:'路线图',faq:'常见问题',featuresTitle:'新手第一次铸造前需要的一切',tryTitle:'体验产品',howTitle:'从困惑到自信的第一次铸造',whyTitle:'在风险时刻提供安全教育',roadmapTitle:'从公开证明到完整安全产品',faqTitle:'常见问题',ctaTitle:'在第一笔交易前建立信任'},
  ja:{features:'機能',safetyCheck:'安全チェック',roadmap:'ロードマップ',faq:'よくある質問',featuresTitle:'初めてのミント前に初心者に必要なすべて',tryTitle:'製品体験を試す',howTitle:'混乱から自信ある初ミントへ',whyTitle:'リスクの瞬間に安全教育を',roadmapTitle:'公開証明から完全な安全製品へ',faqTitle:'よくある質問',ctaTitle:'最初の取引前に信頼を築く'},
  ko:{features:'기능',safetyCheck:'안전 확인',roadmap:'로드맵',faq:'자주 묻는 질문',featuresTitle:'첫 민트 전 초보자에게 필요한 모든 것',tryTitle:'제품 경험해보기',howTitle:'혼란에서 자신감 있는 첫 민트까지',whyTitle:'위험한 순간에 안전 교육',roadmapTitle:'공개 증명에서 완전한 안전 제품까지',faqTitle:'자주 묻는 질문',ctaTitle:'첫 거래 전에 신뢰를 만드세요'},
  ru:{features:'Функции',safetyCheck:'Проверка безопасности',roadmap:'Дорожная карта',faq:'Вопросы',featuresTitle:'Всё, что нужно новичку перед первым минтом',tryTitle:'Попробуйте продукт',howTitle:'От растерянности к уверенному первому минту',whyTitle:'Обучение безопасности в момент риска',roadmapTitle:'От публичного доказательства к полному продукту',faqTitle:'Частые вопросы',ctaTitle:'Создайте доверие перед первой транзакцией'},
  de:{features:'Funktionen',safetyCheck:'Sicherheitsprüfung',roadmap:'Roadmap',faq:'FAQ',featuresTitle:'Alles, was Anfänger vor dem ersten Mint brauchen',tryTitle:'Produkterlebnis testen',howTitle:'Von Verwirrung zum sicheren ersten Mint',whyTitle:'Sicherheitsbildung im Moment des Risikos',roadmapTitle:'Vom öffentlichen Nachweis zum kompletten Produkt',faqTitle:'Häufige Fragen',ctaTitle:'Vertrauen vor der ersten Transaktion aufbauen'},
  it:{features:'Funzioni',safetyCheck:'Controllo sicurezza',roadmap:'Roadmap',faq:'FAQ',featuresTitle:'Tutto ciò che serve a un principiante prima del primo mint',tryTitle:'Prova l’esperienza prodotto',howTitle:'Dalla confusione al primo mint sicuro',whyTitle:'Educazione alla sicurezza nel momento del rischio',roadmapTitle:'Da prova pubblica a prodotto completo',faqTitle:'Domande frequenti',ctaTitle:'Crea fiducia prima della prima transazione'},
  vi:{features:'Tính năng',safetyCheck:'Kiểm tra an toàn',roadmap:'Lộ trình',faq:'Câu hỏi',featuresTitle:'Mọi thứ người mới cần trước lần mint đầu tiên',tryTitle:'Thử trải nghiệm sản phẩm',howTitle:'Từ bối rối đến lần mint đầu tự tin',whyTitle:'Giáo dục an toàn tại thời điểm rủi ro',roadmapTitle:'Từ bằng chứng công khai đến sản phẩm hoàn chỉnh',faqTitle:'Câu hỏi thường gặp',ctaTitle:'Xây dựng niềm tin trước giao dịch đầu tiên'},
  th:{features:'ฟีเจอร์',safetyCheck:'ตรวจความปลอดภัย',roadmap:'แผนงาน',faq:'คำถาม',featuresTitle:'ทุกสิ่งที่มือใหม่ต้องการก่อนมินต์ครั้งแรก',tryTitle:'ลองประสบการณ์ผลิตภัณฑ์',howTitle:'จากความสับสนสู่มินต์แรกอย่างมั่นใจ',whyTitle:'การศึกษาความปลอดภัยในเวลาที่เสี่ยง',roadmapTitle:'จากหลักฐานสาธารณะสู่ผลิตภัณฑ์ที่สมบูรณ์',faqTitle:'คำถามที่พบบ่อย',ctaTitle:'สร้างความไว้วางใจก่อนธุรกรรมแรก'},
  ms:{features:'Ciri',safetyCheck:'Semakan Keselamatan',roadmap:'Pelan Hala Tuju',faq:'Soalan Lazim',featuresTitle:'Semua yang pemula perlukan sebelum mint pertama',tryTitle:'Cuba pengalaman produk',howTitle:'Dari keliru kepada mint pertama yang yakin',whyTitle:'Pendidikan keselamatan pada saat risiko',roadmapTitle:'Dari bukti awam kepada produk lengkap',faqTitle:'Soalan lazim',ctaTitle:'Bina kepercayaan sebelum transaksi pertama'}
};
if (typeof document !== 'undefined') {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { entry.target.classList.toggle('visible', entry.isIntersecting); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  const select2 = document.getElementById('language');
  if (select2) select2.addEventListener('change', () => {
    const dict = pageTranslations[select2.value];
    if (!dict) return;
    document.querySelectorAll('[data-i18n]').forEach(el => { const key = el.getAttribute('data-i18n'); if (dict[key]) el.textContent = dict[key]; });
  });
}


if (typeof document !== 'undefined') {
  const langSelect = document.getElementById('language');
  if (langSelect) langSelect.addEventListener('change', () => {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) { combo.value = langSelect.value; combo.dispatchEvent(new Event('change')); }
  });
}

// Full page translation fix
if (typeof document !== 'undefined') {
  const fullLang = document.getElementById('language');
  if (fullLang) {
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match) fullLang.value = decodeURIComponent(match[1]);
    fullLang.addEventListener('change', () => {
      const lang = fullLang.value;
      if (lang === 'en') {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      } else {
        document.cookie = 'googtrans=/en/' + lang + '; path=/;';
      }
      location.reload();
    });
  }
}

// Real full page translation without Google bar
if (typeof document !== 'undefined') {
  const originalTexts = [];
  function collectTexts() {
    if (originalTexts.length) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('.notranslate') || parent.closest('#language') || parent.closest('script') || parent.closest('style')) return NodeFilter.FILTER_REJECT;
        return node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let node;
    while ((node = walker.nextNode())) originalTexts.push({ node, text: node.textContent });
  }
  async function translateText(text, lang) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' + encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(text);
    const res = await fetch(url);
    const data = await res.json();
    return data && data[0] ? data[0].map(part => part[0]).join('') : text;
  }
  async function translatePage(lang) {
    collectTexts();
    if (lang === 'en') { originalTexts.forEach(item => item.node.textContent = item.text); return; }
    for (const item of originalTexts) {
      const trimmed = item.text.trim();
      if (trimmed.length < 2) continue;
      try { item.node.textContent = item.text.replace(trimmed, await translateText(trimmed, lang)); } catch (e) {}
    }
  }
  const realLang = document.getElementById('language');
  if (realLang) {
    const newSelect = realLang.cloneNode(true);
    realLang.replaceWith(newSelect);
    newSelect.addEventListener('change', () => translatePage(newSelect.value));
  }
}

if (typeof document !== 'undefined') {
  const nftBtn = document.getElementById('nftCheckBtn');
  if (nftBtn) nftBtn.addEventListener('click', () => {
    const collection = document.getElementById('collection').value || 'Unknown collection';
    const tokenId = document.getElementById('tokenId').value || 'Not given';
    const contract = document.getElementById('contract').value || 'Not given';
    const marketplace = document.getElementById('marketplace').value || 'Not given';
    const market = document.querySelector('input[name="market"]:checked').value;
    const verified = document.querySelector('input[name="verified"]:checked').value;
    let score = 100; const notes = [];
    if (!/^0x[a-fA-F0-9]{40}$/.test(contract)) { score -= 25; notes.push('Contract address format is not valid. Verify it from the official collection page.'); }
    if (!/^https:\/\//.test(marketplace)) { score -= 20; notes.push('Marketplace link is missing or not secure.'); }
    if (market === 'no') { score -= 20; notes.push('This NFT is not available in the market. Do not pay outside a trusted marketplace.'); }
    if (market === 'unknown') { score -= 10; notes.push('Check marketplace availability before buying.'); }
    if (verified === 'no') { score -= 30; notes.push('Collection is not verified. Fake collection risk is high.'); }
    if (verified === 'unknown') { score -= 15; notes.push('Verify the collection badge and official links.'); }
    if (score < 0) score = 0;
    const level = score >= 80 ? 'Low Risk' : score >= 50 ? 'Medium Risk' : 'High Risk';
    const cls = score >= 80 ? 'risk-low' : score >= 50 ? 'risk-medium' : 'risk-high';
    document.getElementById('nftResult').innerHTML = '<div class="eyebrow">NFT Full Details</div><div class="result-score score-pop">' + score + ' / 100</div><div class="risk ' + cls + '">' + level + '</div><ul><li><strong>Collection:</strong> ' + collection + '</li><li><strong>Token ID:</strong> ' + tokenId + '</li><li><strong>Contract:</strong> ' + contract + '</li><li><strong>Marketplace:</strong> ' + marketplace + '</li><li><strong>Market available:</strong> ' + market + '</li><li><strong>Verified:</strong> ' + verified + '</li></ul><p class="muted">Safety notes:</p><ul>' + (notes.length ? notes.map(n => '<li>' + n + '</li>').join('') : '<li>Basic NFT details look safer. Still verify official links before buying.</li>') + '</ul>';
  });
}

if (typeof document !== 'undefined') {
  const walletBtn = document.getElementById('walletCheckBtn');
  if (walletBtn) walletBtn.addEventListener('click', async () => {
    const address = document.getElementById('walletAddress').value.trim();
    const chain = document.getElementById('chain').value;
    const box = document.getElementById('walletResult');
    if (!address) { box.innerHTML = '<div class="eyebrow">Wallet Result</div><h3>Enter a public wallet address</h3><p class="muted">Never enter seed phrase or private key.</p>'; return; }
    box.innerHTML = '<div class="eyebrow">Wallet Result</div><h3>Checking wallet NFTs...</h3><p class="muted">Reading public NFT data and market source links.</p>';
    let items = [];
    try {
      const bases = { ethereum:'https://eth.blockscout.com', polygon:'https://polygon.blockscout.com', base:'https://base.blockscout.com', bnb:'https://bsc.blockscout.com' };
      if (bases[chain]) {
        const res = await fetch(bases[chain] + '/api/v2/addresses/' + address + '/nft');
        const data = await res.json();
        items = data.items || [];
      }
    } catch (e) {}
    const spamWords = ['claim','airdrop','free','reward','bonus','visit','winner','gift'];
    const spam = items.filter(i => spamWords.some(w => JSON.stringify(i).toLowerCase().includes(w)));
    const real = items.length - spam.length;
    const explorer = chain === 'solana' ? 'https://solscan.io/account/' + address : 'https://etherscan.io/address/' + address;
    box.innerHTML = '<div class="eyebrow">Wallet NFT Full Details</div>' +
      '<div class="stats"><div class="stat"><strong>' + items.length + '</strong><span>Total NFTs found</span></div><div class="stat"><strong>' + real + '</strong><span>Possible real</span></div><div class="stat"><strong>' + spam.length + '</strong><span>Possible spam</span></div><div class="stat"><strong>' + chain + '</strong><span>Chain</span></div></div>' +
      '<ul><li><strong>Wallet:</strong> ' + address + '</li><li><strong>Listed:</strong> Check marketplace source links below for live listed status.</li><li><strong>Floor price:</strong> Live floor needs marketplace data, open OpenSea or Blur source.</li><li><strong>Buyers / Sellers / Holders:</strong> Open collection page from source links for live holder and trade counts.</li></ul>' +
      '<p class="muted">Official sources</p><div class="actions"><a class="btn secondary" target="_blank" href="https://opensea.io/' + address + '">OpenSea</a><a class="btn secondary" target="_blank" href="https://blur.io">Blur</a><a class="btn secondary" target="_blank" href="https://magiceden.io">Magic Eden</a><a class="btn secondary" target="_blank" href="' + explorer + '">Explorer</a></div>' +
      (items.length ? '<p class="muted">NFT list preview</p><ul>' + items.slice(0,10).map(i => '<li>' + ((i.token && (i.token.name || i.token.symbol)) || i.id || 'NFT') + '</li>').join('') + '</ul>' : '<p class="muted">No NFT data returned from public source for this wallet or chain. Open source links to verify live.</p>');
  });
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('.chain-logo').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.chain-logo').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const select = document.getElementById('chain');
    if (select) select.value = btn.dataset.chain;
  }));
}

if (typeof document !== 'undefined') {
  const splash = document.getElementById('splash');
  let startY = null;
  function enterSite() { if (splash) { splash.classList.add('hide'); setTimeout(() => splash.remove(), 850); } }
  if (splash) {
    splash.addEventListener('touchstart', e => startY = e.touches[0].clientY, { passive: true });
    splash.addEventListener('touchend', e => { if (startY !== null && startY - e.changedTouches[0].clientY > 50) enterSite(); });
    splash.addEventListener('click', enterSite);
    
  }
  const langBtn = document.getElementById('langBtn');
  const langPanel = document.getElementById('langPanel');
  const langOptions = document.getElementById('langOptions');
  const langSelect = document.getElementById('language');
  if (langBtn && langPanel && langOptions && langSelect) {
    [...langSelect.options].forEach(opt => {
      const b = document.createElement('button');
      b.className = 'lang-option';
      b.textContent = opt.textContent;
      b.onclick = () => {
        langBtn.textContent = opt.textContent;
        langPanel.classList.remove('open');
        langSelect.value = opt.value;
        langSelect.dispatchEvent(new Event('change'));
      };
      langOptions.appendChild(b);
    });
    langBtn.onclick = () => langPanel.classList.add('open');
    langPanel.onclick = e => { if (e.target === langPanel) langPanel.classList.remove('open'); };
  }
}

if (typeof document !== 'undefined') {
  const avatar = document.getElementById('supportAvatar');
  const panel = document.getElementById('supportPanel');
  if (avatar && panel) avatar.onclick = () => panel.classList.toggle('open');
}

if (typeof document !== 'undefined' && typeof location !== 'undefined') {
  const version = '20261230-0426';
  if (localStorage.getItem('safestartVersion') !== version) {
    localStorage.setItem('safestartVersion', version);
    if (!location.search.includes('v=' + version)) location.replace(location.pathname + '?v=' + version + location.hash);
  }
}

if (typeof document !== 'undefined') {
  const swipeBtn = document.getElementById('swipeBtn');
  const splashEl = document.getElementById('splash');
  if (swipeBtn && splashEl) swipeBtn.onclick = () => { splashEl.classList.add('hide'); setTimeout(() => splashEl.remove(), 850); };
  const bubble = document.getElementById('avatarBubble');
  const messages = ['Hello, need help? Click me', 'Stay safe, check before you mint', 'Need support? Click me', 'Not sure about an NFT? Click me', 'SafeStart is here to help'];
  let msgIndex = 0;
  if (bubble) setInterval(() => { msgIndex = (msgIndex + 1) % messages.length; bubble.textContent = messages[msgIndex]; bubble.style.animation = 'none'; void bubble.offsetWidth; bubble.style.animation = ''; }, 6000);
}

if (typeof document !== 'undefined') {
  const bubble2 = document.getElementById('avatarBubble');
  const msgs2 = ['Hello, need help? Click me', 'Stay safe, check before you mint', 'Need support? Click me', 'Not sure about an NFT? Click me'];
  let i2 = 0;
  if (bubble2) setInterval(() => { i2 = (i2 + 1) % msgs2.length; bubble2.textContent = msgs2[i2]; }, 6000);
}

if (typeof document !== 'undefined') {
  const dragAvatar = document.getElementById('supportAvatar');
  const dragBubble = document.getElementById('avatarBubble');
  const dragPanel = document.getElementById('supportPanel');
  if (dragAvatar) {
    let dragging = false, moved = false, offsetX = 0, offsetY = 0;
    dragAvatar.addEventListener('pointerdown', e => { dragging = true; moved = false; const r = dragAvatar.getBoundingClientRect(); offsetX = e.clientX - r.left; offsetY = e.clientY - r.top; dragAvatar.setPointerCapture(e.pointerId); });
    dragAvatar.addEventListener('pointermove', e => { if (!dragging) return; if (Math.abs(e.clientX) > 0) moved = moved || Math.hypot(e.movementX||0,e.movementY||0) > 2; const x = Math.max(8, Math.min(innerWidth - 66, e.clientX - offsetX)); const y = Math.max(8, Math.min(innerHeight - 66, e.clientY - offsetY)); dragAvatar.style.left = x + 'px'; dragAvatar.style.top = y + 'px'; dragAvatar.style.bottom = 'auto'; if (dragBubble) { dragBubble.style.left = (x + 64) + 'px'; dragBubble.style.top = y + 'px'; dragBubble.style.bottom = 'auto'; } if (dragPanel) { dragPanel.style.left = x + 'px'; dragPanel.style.top = (y + 68) + 'px'; dragPanel.style.bottom = 'auto'; } });
    dragAvatar.addEventListener('pointerup', () => { dragging = false; if (!moved && dragPanel) dragPanel.classList.toggle('open'); });
  }
}

if (typeof document !== 'undefined') {
  const bh = document.getElementById('supportAvatar');
  const sp = document.getElementById('supportPanel');
  if (bh && sp) bh.addEventListener('click', () => sp.classList.toggle('open'));
}
