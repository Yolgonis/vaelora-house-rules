# Changelog

## 1.4.0

- Yeni kural: Faith skill'i. Skill listesine Faith (WIS) eklenir; Ariadne's SRD'nin Faith skill'idir ve aynı anahtarı ("fat") kullanır, karakterlerdeki mevcut yetkinlikler korunur. Ariadne'nin "Skills" ayarı açıksa Mettle ve Perseverance listeden çıkarılır; kapalıysa Faith yine eklenir. Ariadne'nin dosyalarına ve ayarlarına dokunulmaz.

## 1.3.0

- Yeni kural: midi-qol: başka sahnedeki token'ı sorma. GM bir karakteri kullanırken token'ı baktığı sahnede değilse midi-qol'un "Token on another scene" penceresi çıkmaz; kullanım "Use it anyway" seçilmiş gibi baktığınız sahnede sürer. Yalnızca bu pencere yanıtlanır (başlığı ve "use" düğmesiyle tanınır); tepki penceresi ve diğer pencereler değişmez, midi-qol dosyalarına dokunulmaz. Ayarlardan kapatılınca midi-qol'un özgün davranışı geri gelir.

## 1.2.1

- Çift kaynak girdileri artık dünya açılırken değil, Compendium Browser ilk kez açıldığında toplanır; tarayıcıyı açmayan istemciler paketleri indekslemez. `api.hiddenDuplicates()` artık Promise döndürür.
- Kesinti Cezası paneli, aktör güncellemelerinde yalnızca modülün kendi kayıtları değiştiğinde yenilenir.

## 1.2.0

- Yeni kural: Çift kaynak girdilerini gizle. Satın alınmış kitaplarda karşılığı olan aynı ad, tür ve kaynaklı kopyalar (CPR, midi-qol örnekleri, SRD) Compendium Browser'da gizlenir (canlı dünyada 280 girdi). Aynı kitabın farklı yazılışları (Tasha’s, EFotA, FRHoF, RtHW, MoDr, AU, "Grim Hollow: Player's Guide") Source filtresinde tek satırda görünür. Hiçbir paket değiştirilmez.

## 1.1.3

- Kesinti Cezası paneli tek satırlı tabloya çevrildi: sayaçlar düz rakam (sıfırlar soluk), oyuncu adı karakter adıyla aynıysa tekrarlanmıyor, satırda İhlal düğmesi ve küçük simge düğmeleri; "+ + İhlal" çift artısı düzeltildi; sekmeler sade çizgi.

## 1.1.2

- Recovery sekmesinden başka sekmeye geçip geri dönünce karakter sayfası boş kalıyordu; sekme artık sayfanın kendi sekme değişimiyle açılıyor.

## 1.1.1

- Foundry v14 ve D&D5e 6 desteği: Söz Ağızdan Bir Kere Çıkar artık D&D5e 6.x sürümünde de zar otomasyonunu açıyor (önce yalnızca 5.x).
- D&D5e 6 zar parçalarını pre-roll hook'larından sonra kurduğu için -1d4 cezası zara eklenmiyordu; ceza artık kurulmuş zarın terimlerine ekleniyor. Disadvantage ve yük harcama zaten çalışıyordu.

## 1.1.0

- Enhanced Recovery sekmesi yeniden tasarlandı: başlıkta tek cümlelik özet ("+10 HP / tur") ve açma/kapama anahtarı; baskılanma, son yenilenme ve görünür özellik durum çiplerinde.
- Yalnızca seçilen yöntemin alanları görünür (sabit/yüzde için miktar, formül için formül); tetikleyici iki seçenekli anahtar, baskılayan hasar türleri hap biçiminde.
- Az kullanılan ayarlar katlanır "Gelişmiş" bölümünde.
- Değişiklikler kendiliğinden kaydedilir; "Kaydet" düğmesi kaldırıldı. "Şimdi dene" iyileşmeyi savaş dışında bir kez uygular.
- Sekme metinleri Türkçe.

## 1.0.0

- `remove-electrum` 1.0.0, `muhurlu-bogaz-kelepcesi` 1.3.0, `enhanced-recovery` 0.9.2 ve `soz-agizdan-bir-kere-cikar` 1.2.4 tek modülde birleşti; geçmişleri korundu.
- Her kural modül ayarlarından ayrı ayrı açılıp kapatılabilir.
- İlk açılışta eski modüllerin dünya verileri (kelepçe işareti; Recovery ayarı, son iyileşme ve baskılama; Söz'ün karakter durumu ve dört ayarı) bu modüle taşınır.
- Söz'ün soket kanalı, ayarları ve API'si artık `vaelora-house-rules` altında; testleri `tests/consequences/` içinde.
- Kelepçenin "sihirli eşyaları da engelle" ayarı artık `spellLock.blockMagicItems` anahtarında.
- `EnhancedRecovery` makro API'si aynı adla duruyor.
