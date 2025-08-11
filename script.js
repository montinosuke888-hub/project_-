document.addEventListener('DOMContentLoaded', function() {
    const unlockButton = document.getElementById('unlock-button');
    const passcodeInput = document.getElementById('passcode-input');
    const lockedSection = document.getElementById('locked-section');
    const unlockedContent = document.getElementById('unlocked-content');
    const errorMessage = document.getElementById('error-message');

    // ここに正しい暗証番号を設定します。
    // 例: "1234"
    const correctPasscode = "789789";

    unlockButton.addEventListener('click', function() {
        const inputPasscode = passcodeInput.value;

        if (inputPasscode === correctPasscode) {
            // 暗証番号が正しい場合
            lockedSection.style.display = 'none'; // ロック画面を非表示に
            unlockedContent.style.display = 'block'; // コンテンツを表示
            errorMessage.textContent = ''; // エラーメッセージをクリア
        } else {
            // 暗証番号が間違っている場合
            errorMessage.textContent = '暗証番号が違います。';
            passcodeInput.value = ''; // 入力欄をクリア
            passcodeInput.focus(); // 入力欄にカーソルを戻す
        }
    });
});