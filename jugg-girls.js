function calculate() {
    // 各入力欄から値を取得
    const totalWins = parseFloat(document.getElementById('当選回数').value);
    const num32 = parseFloat(document.getElementById('num32').value);
    const num191_1 = parseFloat(document.getElementById('num191_1').value);
    const num84 = parseFloat(document.getElementById('num84').value);
    const num191_2 = parseFloat(document.getElementById('num191_2').value);
    const num279 = parseFloat(document.getElementById('num279').value);
    const num362 = parseFloat(document.getElementById('num362').value);
    
    // 入力値の検証
    if (isNaN(totalWins) || isNaN(num32) || isNaN(num191_1) || isNaN(num84) || isNaN(num191_2) || isNaN(num279) || isNaN(num362)) {
        document.getElementById('totalSum').textContent = '無効な入力';
        return;
    }
    
    // 比較割合の生の値を計算
    const rawRatio1 = num32 / num191_1;
    const rawRatio2 = num32 / totalWins;
    const rawRatio3 = num84 / totalWins;
    const rawRatio4 = num191_2 / totalWins;
    const rawRatio5 = num279 / totalWins;
    const rawRatio6 = num362 / totalWins;
    
    // 計算結果を表示（パーセンテージに変換）
    document.getElementById('compRatio1').textContent = isFinite(rawRatio1) ? (rawRatio1 * 100).toFixed(1) + ' %' : '計算不可';
    document.getElementById('compRatio2').textContent = isFinite(rawRatio2) ? (rawRatio2 * 100).toFixed(1) + ' %' : '計算不可';
    document.getElementById('compRatio3').textContent = isFinite(rawRatio3) ? (rawRatio3 * 100).toFixed(1) + ' %' : '計算不可';
    document.getElementById('compRatio4').textContent = isFinite(rawRatio4) ? (rawRatio4 * 100).toFixed(1) + ' %' : '計算不可';
    document.getElementById('compRatio5').textContent = isFinite(rawRatio5) ? (rawRatio5 * 100).toFixed(1) + ' %' : '計算不可';
    document.getElementById('compRatio6').textContent = isFinite(rawRatio6) ? (rawRatio6 * 100).toFixed(1) + ' %' : '計算不可';

    // 全体比較の計算
    // 基準値 (1 + 0.237 + 0.5 + 0.8 + 0.9 + 0.95)
    const standardValue = 4.387;
    // 生の割合を合計
    const sumOfRatios = rawRatio1 + rawRatio2 + rawRatio3 + rawRatio4 + rawRatio5 + rawRatio6;
    // 合計を基準値で割り、パーセンテージに変換
    const totalSum = (sumOfRatios / standardValue) * 100;

    // 合計値を表示
    document.getElementById('totalSum').textContent = isFinite(totalSum) ? totalSum.toFixed(1) + ' %' : '計算不可';
}

function clearAll() {
    // 全ての入力欄をクリア
    document.getElementById('当選回数').value = '';
    document.getElementById('num32').value = '';
    document.getElementById('num191_1').value = '';
    document.getElementById('num84').value = '';
    document.getElementById('num191_2').value = '';
    document.getElementById('num279').value = '';
    document.getElementById('num362').value = '';

    // 全ての計算結果をクリア
    document.getElementById('compRatio1').textContent = '';
    document.getElementById('compRatio2').textContent = '';
    document.getElementById('compRatio3').textContent = '';
    document.getElementById('compRatio4').textContent = '';
    document.getElementById('compRatio5').textContent = '';
    document.getElementById('compRatio6').textContent = '';
    document.getElementById('totalSum').textContent = '';
    
    // ポップアップを非表示にする
    hideResult();
}

// 新しい関数：計算を実行し、結果ボックスを表示する
function calculateAndShowResult() {
    calculate();
    document.getElementById('result-box').style.display = 'block';
}

// 新しい関数：結果ボックスを非表示にする
function hideResult() {
    document.getElementById('result-box').style.display = 'none';
}

// 入力欄の自動移動機能
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.auto-move');
    inputs.forEach((input, index) => {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                if (index < inputs.length - 1) {
                    inputs[index + 1].focus();
                } else {
                    document.querySelector('button').focus();
                }
            }
        });
    });
});