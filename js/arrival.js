try {
    if (sessionStorage.getItem('planetArrive')) {
        document.documentElement.classList.add('planet-arriving');
        setTimeout(function () {
            document.documentElement.classList.remove('planet-arriving');
        }, 4000);
    }
} catch (e) { }
