// جلب العناصر الرئيسية للتحكم في عرض الواجهات
const authView = document.getElementById('auth-view');
const dashboardView = document.getElementById('dashboard-view');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showLoginBtn = document.getElementById('show-login-btn');
const showRegisterBtn = document.getElementById('show-register-btn');
const loginMessage = document.getElementById('login-message');
const registerMessage = document.getElementById('register-message');

// حالات الأجهزة
let devices = {
    light: { state: 'off', manualBtn: document.getElementById('light-manual-btn') },
    fan: { state: 'off', manualBtn: document.getElementById('fan-manual-btn') }
};

// ------------------------------
// I. وظائف عرض الواجهة
// ------------------------------

// وظيفة لعرض واجهة معينة وإخفاء الأخرى
function switchView(viewId) {
    if (viewId === 'dashboard') {
        authView.style.display = 'none';
        dashboardView.style.display = 'block';
        // تهيئة البيانات عند الدخول
        updateSensorReadings();
    } else {
        authView.style.display = 'flex';
        dashboardView.style.display = 'none';
    }
}

// التبديل بين نماذج تسجيل الدخول وإنشاء الحساب
showLoginBtn.addEventListener('click', () => {
    loginForm.classList.add('active-form');
    registerForm.classList.remove('active-form');
    showLoginBtn.classList.add('active');
    showRegisterBtn.classList.remove('active');
    loginMessage.textContent = ''; // مسح الرسالة
});

showRegisterBtn.addEventListener('click', () => {
    registerForm.classList.add('active-form');
    loginForm.classList.remove('active-form');
    showRegisterBtn.classList.add('active');
    showLoginBtn.classList.remove('active');
    registerMessage.textContent = ''; // مسح الرسالة
});

// ------------------------------
// II. وظائف المصادقة (وهمية)
// ------------------------------

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginMessage.textContent = 'جاري التحقق من البيانات...';
    
    // محاكاة تسجيل دخول ناجح بعد 1 ثانية
    setTimeout(() => {
        loginMessage.textContent = '';
        switchView('dashboard');
    }, 1000);
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    registerMessage.textContent = 'جاري إنشاء الحساب...';
    
    // محاكاة إنشاء حساب ناجح
    setTimeout(() => {
        registerMessage.textContent = 'تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول.';
        // العودة لواجهة تسجيل الدخول
        showLoginBtn.click();
    }, 1500);
});

document.getElementById('logout-btn').addEventListener('click', () => {
    switchView('auth');
});

// ------------------------------
// III. وظائف لوحة التحكم (وهمية)
// ------------------------------

// تحديث قراءات الحساسات (وهمية)
function updateSensorReadings() {
    const tempValue = (Math.random() * (30 - 20) + 20).toFixed(1); // 20 - 30 C
    const humidityValue = (Math.random() * (80 - 40) + 40).toFixed(0); // 40 - 80 %
    const airPPM = (Math.random() * (500 - 300) + 300).toFixed(0); // 300 - 500 PPM

    // حالة الحركة الوهمية (20% احتمال وجود حركة)
    const isMotion = Math.random() < 0.2;
    const motionText = isMotion ? 'تم الكشف' : 'لم يتم الكشف';
    const motionClass = isMotion ? 'status-danger' : 'status-ok';

    document.getElementById('temp-value').textContent = `${tempValue} °C`;
    document.getElementById('humidity-value').textContent = `${humidityValue} %`;
    document.getElementById('air-value').textContent = `جيدة (${airPPM} PPM)`;

    const motionElement = document.getElementById('motion-value');
    motionElement.textContent = motionText;
    motionElement.className = 'data-value ' + motionClass;
    
    // تحديث كل 5 ثواني
    setTimeout(updateSensorReadings, 5000);
}


// التحكم اليدوي في الأجهزة (الإضاءة والمروحة)
function toggleDevice(device) {
    const deviceState = devices[device].state;
    const btn = devices[device].manualBtn;

    if (deviceState === 'off') {
        devices[device].state = 'on';
        btn.textContent = 'تشغيل';
        btn.classList.replace('off', 'on');
    } else {
        devices[device].state = 'off';
        btn.textContent = 'إيقاف';
        btn.classList.replace('on', 'off');
    }
    console.log(`${device} تم التبديل إلى: ${devices[device].state}`);
}

// تحديث الجدولة الزمنية (وهمية)
function updateScheduleTime(device, action) {
    const timeInput = document.getElementById(`${device}-${action}-time`).value;
    console.log(`تم تعيين جدولة ${device} ${action} على: ${timeInput}`);
    alert(`تم حفظ جدولة ${device === 'light' ? 'الإضاءة' : 'المروحة'} ${action === 'on' ? 'التشغيل' : 'الإيقاف'} عند الساعة: ${timeInput}`);
}

// تفعيل/إلغاء أتمتة الحركة (وهمية)
function toggleAutomationSetting(setting) {
    const isChecked = document.getElementById(`${setting}-auto`).checked;
    const status = isChecked ? 'مفعلة' : 'ملغاة';
    console.log(`أتمتة ${setting} أصبحت: ${status}`);
    alert(`أتمتة الحركة أصبحت: ${status}`);
}


// البدء بعرض واجهة المصادقة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    switchView('auth');
});