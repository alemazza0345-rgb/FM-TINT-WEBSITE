// COOKIE CONSENT & GOOGLE ANALYTICS
// Sostituisci 'G-XXXXXXXXXX' con il tuo ID di Google Analytics
var GA_ID = 'G-XXXXXXXXXX';

function getCookie(name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
}

function setCookie(name, value, days) {
    var d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = name + '=' + value + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
}

function loadGoogleAnalytics() {
    if (GA_ID === 'G-XXXXXXXXXX') return; // Non caricare se ID non configurato
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);
    script.onload = function() {
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', GA_ID, { anonymize_ip: true });
    };
}

function acceptCookies() {
    setCookie('cookie_consent', 'accepted', 365);
    document.getElementById('cookieBanner').classList.add('hidden');
    loadGoogleAnalytics();
}

function rejectCookies() {
    setCookie('cookie_consent', 'rejected', 365);
    document.getElementById('cookieBanner').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
    var consent = getCookie('cookie_consent');
    if (consent === 'accepted') {
        loadGoogleAnalytics();
    } else if (!consent) {
        document.getElementById('cookieBanner').classList.add('visible');
    }
});
