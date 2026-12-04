const menuToggle = document.getElementById('menuToggle');
const menuNav = document.getElementById('menuNav');
if (menuToggle && menuNav) {
    menuToggle.addEventListener('click', () => menuNav.classList.toggle('buka'));
}

const formDaftar = document.getElementById('formDaftar');
const pesanDaftar = document.getElementById('pesanDaftar');
if (formDaftar && pesanDaftar) {
    formDaftar.addEventListener('submit', (e) => {
        e.preventDefault();
        pesanDaftar.className = 'pesan sukses';
        pesanDaftar.textContent = 'Form daftar tervalidasi';
    });
}

const formLogin = document.getElementById('formLogin');
const pesanLogin = document.getElementById('pesanLogin');
if (formLogin && pesanLogin) {
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        pesanLogin.className = 'pesan sukses';
        pesanLogin.textContent = 'Form login tervalidasi';
    });
}

const formReset = document.getElementById('formReset');
const pesanReset = document.getElementById('pesanReset');
if (formReset && pesanReset) {
    formReset.addEventListener('submit', (e) => {
        e.preventDefault();
        const passBaru = document.getElementById('passwordBaru').value;
        const konfirmasi = document.getElementById('konfirmasiPassword').value;

        if (passBaru !== konfirmasi) {
            pesanReset.className = 'pesan error';
            pesanReset.textContent = 'Konfirmasi password tidak cocok.';
            return;
        }

        pesanReset.className = 'pesan sukses';
        pesanReset.textContent = 'Password berhasil diperbarui';
    });
}