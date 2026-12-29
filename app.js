function safetyScore(input) {
  let score = 100;
  const notes = [];
  if (input.seed === 'yes') { score -= 70; notes.push('Seed phrase chaile site ta scam hote pare. Wallet connect koro na.'); }
  if (input.official === 'no') { score -= 35; notes.push('Official link na hole fake mint hobar chance beshi.'); }
  if (input.official === 'unknown') { score -= 20; notes.push('Official account theke link ta age verify koro.'); }
  if (!/^https:\/\//.test(input.url || '')) { score -= 15; notes.push('Safe https link chara mint koro na.'); }
  if (Number(input.amount) > 100) { score -= 15; notes.push('Boro amount er age cooling off time nao.'); }
  if (score < 0) score = 0;
  return { score, notes };
}
if (typeof document !== 'undefined') {
  document.getElementById('checkBtn').addEventListener('click', () => {
    const result = safetyScore({
      url: document.getElementById('url').value,
      seed: document.getElementById('seed').value,
      official: document.getElementById('official').value,
      amount: document.getElementById('amount').value
    });
    document.getElementById('result').textContent = 'Safety score ' + result.score + ' / 100. ' + (result.notes.join(' ') || 'Basic check pass. Tobuo small amount diye start koro.');
  });
}
if (typeof module !== 'undefined') module.exports = { safetyScore };
