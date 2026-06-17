const iletisimFormu = document.getElementById('iletisimFormu');
const adSoyadInput = document.getElementById('adSoyad');
const mesajInput = document.getElementById('mesaj');

if (iletisimFormu) {
    iletisimFormu.addEventListener('submit', function(event) {
        event.preventDefault();

        const adSoyad = adSoyadInput.value.trim();
        const mesaj = mesajInput.value.trim();

        if (adSoyad === '' || mesaj === '') {
            alert('Lütfen Ad Soyad ve Mesaj alanlarını boş bırakmayınız!');
        } else {
            alert(`Sayın ${adSoyad}, mesajınız alınmıştır.`);
            iletisimFormu.reset();
        }
    });
}