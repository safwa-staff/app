// شاشة الانتظار حتى يرسم Flutter أوّل إطار (العرض نفسه في index.html، يظهر حتى بلا JavaScript).
// ملفٌّ منفصل لا سكربتٌ داخل الصفحة: سياسة أمان المحتوى في نسخة الويب تمنع السكربت المضمّن.
(function () {
  var box = document.getElementById('splash');
  if (!box) return;
  var msg = document.getElementById('splash-msg');
  var retry = document.getElementById('splash-retry');
  // التحميل الأوّل نحو 8 ميغابايت: على 30-50 ك.ب/ث يأخذ 3-4 دقائق، وإعادة التحميل تبدأ الملفّ الكبير من أوّله
  // ⇒ زرّ «أعِد المحاولة» لا يظهر إلا بعد 5 دقائق.
  var t1 = setTimeout(function () {
    msg.textContent = 'التحميل الأوّل يأخذ وقتًا… والمرّات التالية أسرع بإذن الله';
  }, 7000);
  var t2 = setTimeout(function () {
    msg.textContent = 'ما زلنا نحمّل التطبيق، وقد يأخذ دقائق على الاتصال البطيء. أبقِ الصفحة مفتوحة ولا تُعِد تحميلها، فهذا مرّةً واحدة فقط';
  }, 35000);
  var t3 = setTimeout(function () {
    msg.textContent = 'طال التحميل أكثر من المعتاد. إن بقي متوقّفًا فاضغط «أعِد المحاولة»';
    retry.hidden = false;
  }, 300000);
  retry.addEventListener('click', function () { location.reload(); });
  window.addEventListener('flutter-first-frame', function () {
    clearTimeout(t1);
    clearTimeout(t2);
    clearTimeout(t3);
    box.classList.add('gone');
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 500);
  }, { once: true });
})();
