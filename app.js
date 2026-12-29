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
