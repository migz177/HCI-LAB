document.getElementById('acceptButton').addEventListener('click', function() {
    localStorage.setItem('termsAccepted', 'true');
    window.location.href = 'login.html';
});

document.getElementById('declineButton').addEventListener('click', function() {
    localStorage.setItem('termsAccepted', 'false');
    window.location.href = 'login.html';
});
