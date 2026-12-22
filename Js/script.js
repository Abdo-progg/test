document.addEventListener('DOMContentLoaded', () => {
    const PASSCODE = '2012';
    const MAX_LENGTH = PASSCODE.length;

    // عناصر الكيبورد والشاشة الرئيسية
    const mainView = document.getElementById('mainView');
    const displayScreen = document.getElementById('displayScreen');
    const keyButtons = document.querySelectorAll('.key-btn');
    const clearBtn = document.getElementById('clearBtn');
    const backspaceBtn = document.getElementById('backspaceBtn');

    // قائمة الدعوة وأزرارها
    const invitationModal = document.getElementById('invitationModal');
    const acceptBtn = document.getElementById('acceptBtn');
    const rejectBtn = document.getElementById('rejectBtn');

    // شاشات الحوار (القبول 1 إلى 7 + الرفض)
    const overlays = {
        accept1: document.getElementById('acceptDialogOverlay'),
        accept2: document.getElementById('secondAcceptDialogOverlay'),
        accept3: document.getElementById('thirdAcceptDialogOverlay'),
        accept4: document.getElementById('fourthAcceptDialogOverlay'),
        accept5: document.getElementById('fifthAcceptDialogOverlay'),
        accept6: document.getElementById('sixthAcceptDialogOverlay'),
        accept7: document.getElementById('seventhAcceptDialogOverlay'),
        reject: document.getElementById('rejectDialogOverlay')
    };

    // أزرار التنقل داخل الحوارات
    const navButtons = {
        complete1: document.getElementById('completeBtn1'),
        complete2: document.getElementById('completeBtn2'),
        complete3: document.getElementById('completeBtn3'),
        complete4: document.getElementById('completeBtn4'),
        openGift: document.getElementById('openGiftBtn'),
        finalCute: document.getElementById('finalCuteBtn'),
        finalReturn: document.getElementById('finalReturnBtn'),
        backToInviteBtn: document.getElementById('backToInviteBtn')
    };

    let currentInput = '';
    let isLocked = false;
    let statusTimeout = null;

    function updateDisplay(text = null, color = '#8b9bb8') {
        clearTimeout(statusTimeout);
        if (text !== null) {
            displayScreen.textContent = text;
            displayScreen.style.color = color;
            return;
        }
        displayScreen.textContent = currentInput.length > 0 ? '•'.repeat(currentInput.length) : '';
        displayScreen.style.color = '#e2e8f5';
    }

    function showTemporaryMessage(msg, color, duration = 900) {
        isLocked = true;
        updateDisplay(msg, color);
        statusTimeout = setTimeout(() => {
            currentInput = '';
            isLocked = false;
            updateDisplay();
        }, duration);
    }

    function openOverlay(overlayEl) {
        if (!overlayEl) return;
        overlayEl.classList.remove('hidden');
    }

    function closeOverlay(overlayEl) {
        if (!overlayEl) return;
        overlayEl.classList.add('hidden');
    }

    function closeAllOverlays() {
        Object.values(overlays).forEach(el => closeOverlay(el));
    }

    function verifyPasscode() {
        if (currentInput === PASSCODE) {
            isLocked = true;
            updateDisplay('تم الفتح', '#7cb3ff');
            setTimeout(() => {
                mainView.classList.add('fade-out');
                openOverlay(invitationModal);
                isLocked = false;
            }, 350);
        } else {
            showTemporaryMessage('رمز غير صحيح', '#ff7b89', 900);
        }
    }

    function appendDigit(digit) {
        if (isLocked || currentInput.length >= MAX_LENGTH) return;
        currentInput += digit;
        updateDisplay();

        if (currentInput.length === MAX_LENGTH) {
            setTimeout(verifyPasscode, 180);
        }
    }

    // أحداث أزرار الأرقام
    keyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const value = btn.getAttribute('data-value');
            if (value !== null) appendDigit(value);
        });
    });

    // دعم إدخال الأرقام من لوحة المفاتيح الفعلية
    document.addEventListener('keydown', (e) => {
        if (!mainView.classList.contains('fade-out')) {
            if (/^[0-9]$/.test(e.key)) {
                appendDigit(e.key);
            } else if (e.key === 'Backspace') {
                backspaceBtn.click();
            } else if (e.key === 'Escape') {
                clearBtn.click();
            }
        }
    });

    // مسح الكل
    clearBtn.addEventListener('click', () => {
        if (isLocked) return;
        currentInput = '';
        updateDisplay();
    });

    // حذف رقم واحد
    backspaceBtn.addEventListener('click', () => {
        if (isLocked || currentInput.length === 0) return;
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    });

    // قبول الدعوة -> فتح الحوار الأول
    acceptBtn.addEventListener('click', () => {
        closeOverlay(invitationModal);
        openOverlay(overlays.accept1);
    });

    // رفض الدعوة -> فتح شاشة الرفض
    rejectBtn.addEventListener('click', () => {
        closeOverlay(invitationModal);
        openOverlay(overlays.reject);
    });

    // التسلسل من الحوار الأول حتى السابع
    navButtons.complete1.addEventListener('click', () => {
        closeOverlay(overlays.accept1);
        openOverlay(overlays.accept2);
    });

    navButtons.complete2.addEventListener('click', () => {
        closeOverlay(overlays.accept2);
        openOverlay(overlays.accept3);
    });

    navButtons.complete3.addEventListener('click', () => {
        closeOverlay(overlays.accept3);
        openOverlay(overlays.accept4);
    });

    navButtons.complete4.addEventListener('click', () => {
        closeOverlay(overlays.accept4);
        openOverlay(overlays.accept5);
    });

    navButtons.openGift.addEventListener('click', () => {
        closeOverlay(overlays.accept5);
        openOverlay(overlays.accept6);
    });

    navButtons.finalCute.addEventListener('click', () => {
        closeOverlay(overlays.accept6);
        openOverlay(overlays.accept7);
    });

    // الرجوع من نهاية الحوار إلى الكيبورد الرئيسية وإعادة الضبط
    navButtons.finalReturn.addEventListener('click', () => {
        closeAllOverlays();
        currentInput = '';
        isLocked = false;
        updateDisplay();
        mainView.classList.remove('fade-out');
    });

    // الرجوع من شاشة الرفض إلى قائمة الدعوة
    navButtons.backToInviteBtn.addEventListener('click', () => {
        closeOverlay(overlays.reject);
        openOverlay(invitationModal);
    });
});