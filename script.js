// 温度转换
const fahrenheitInput = document.getElementById('fahrenheit');
const celsiusInput = document.getElementById('celsius');

fahrenheitInput.addEventListener('input', (e) => {
    const f = parseFloat(e.target.value);
    if (!isNaN(f)) {
        const c = (f - 32) * 5 / 9;
        celsiusInput.value = c.toFixed(2);
    } else {
        celsiusInput.value = '';
    }
});

celsiusInput.addEventListener('input', (e) => {
    const c = parseFloat(e.target.value);
    if (!isNaN(c)) {
        const f = (c * 9 / 5) + 32;
        fahrenheitInput.value = f.toFixed(2);
    } else {
        fahrenheitInput.value = '';
    }
});

// 压力转换
const psiInput = document.getElementById('psi');
const inHgInput = document.getElementById('inHg');

psiInput.addEventListener('input', (e) => {
    const psi = parseFloat(e.target.value);
    if (!isNaN(psi)) {
        const inHg = psi * 2.03602;
        inHgInput.value = inHg.toFixed(4);
    } else {
        inHgInput.value = '';
    }
});

inHgInput.addEventListener('input', (e) => {
    const inHg = parseFloat(e.target.value);
    if (!isNaN(inHg)) {
        const psi = inHg / 2.03602;
        psiInput.value = psi.toFixed(4);
    } else {
        psiInput.value = '';
    }
});

// 力矩转换
const nmInput = document.getElementById('nm');
const inlbInput = document.getElementById('inlb');

nmInput.addEventListener('input', (e) => {
    const nm = parseFloat(e.target.value);
    if (!isNaN(nm)) {
        const inlb = nm * 8.85075;
        inlbInput.value = inlb.toFixed(4);
    } else {
        inlbInput.value = '';
    }
});

inlbInput.addEventListener('input', (e) => {
    const inlb = parseFloat(e.target.value);
    if (!isNaN(inlb)) {
        const nm = inlb / 8.85075;
        nmInput.value = nm.toFixed(4);
    } else {
        nmInput.value = '';
    }
});

// 长度转换
const meterInput = document.getElementById('meter');
const feetInput = document.getElementById('feet');
const inchInput = document.getElementById('inch');

meterInput.addEventListener('input', (e) => {
    const m = parseFloat(e.target.value);
    if (!isNaN(m)) {
        const ft = m * 3.28084;
        const inch = m * 39.3701;
        feetInput.value = ft.toFixed(4);
        inchInput.value = inch.toFixed(4);
    } else {
        feetInput.value = '';
        inchInput.value = '';
    }
});

feetInput.addEventListener('input', (e) => {
    const ft = parseFloat(e.target.value);
    if (!isNaN(ft)) {
        const m = ft / 3.28084;
        const inch = ft * 12;
        meterInput.value = m.toFixed(4);
        inchInput.value = inch.toFixed(4);
    } else {
        meterInput.value = '';
        inchInput.value = '';
    }
});

inchInput.addEventListener('input', (e) => {
    const inch = parseFloat(e.target.value);
    if (!isNaN(inch)) {
        const m = inch / 39.3701;
        const ft = inch / 12;
        meterInput.value = m.toFixed(4);
        feetInput.value = ft.toFixed(4);
    } else {
        meterInput.value = '';
        feetInput.value = '';
    }
});

// 体积转换
const literInput = document.getElementById('liter');
const quartInput = document.getElementById('quart');

literInput.addEventListener('input', (e) => {
    const l = parseFloat(e.target.value);
    if (!isNaN(l)) {
        const qt = l * 1.05669;
        quartInput.value = qt.toFixed(4);
    } else {
        quartInput.value = '';
    }
});

quartInput.addEventListener('input', (e) => {
    const qt = parseFloat(e.target.value);
    if (!isNaN(qt)) {
        const l = qt / 1.05669;
        literInput.value = l.toFixed(4);
    } else {
        literInput.value = '';
    }
});
