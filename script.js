function callNumber(num) {
    window.location.href = "tel:" + num;
}

function findNearby() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(pos) {
            let lat = pos.coords.latitude;
            let lon = pos.coords.longitude;

            let url = "https://www.google.com/maps/search/police/@" + lat + "," + lon + ",15z";
            window.open(url);
        });
    } else {
        alert("Location not supported");
    }
}