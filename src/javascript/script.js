document.querySelector('#search').addEventListener('submit', async (event) => {
    event.preventDefault();

    const cityName = document.querySelector('#city_name').value;

    if (!cityName) {
        document.querySelector("#weather").classList.remove('show');
        showAlert('Você precisa digitar uma cidade...');
        return;
    }

    const apiKey = '8a60b2de14f7a17c7a11706b2cfcd87c';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`

    const results = await fetch(apiUrl);
    const json = await results.json();

    if (json.cod === 200) {
        showInfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            description: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            condition: json.weather[0].main,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity,
        });
    } else {
        document.querySelector("#weather").classList.remove('show');
        showAlert(`
            Não foi possível localizar...

            <img src="src/images/404.svg"/>
        `)
    }
});

function showInfo(json){
    showAlert('');

    document.querySelector("#weather").classList.add('show');

    document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;

    document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
    document.querySelector('#temp_description').innerHTML = `${json.description}`;
    document.querySelector('#temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`)

    document.querySelector('#temp_max').innerHTML = `${json.tempMax.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
    document.querySelector('#temp_min').innerHTML = `${json.tempMin.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
    document.querySelector('#humidity').innerHTML = `${json.humidity}%`;
    document.querySelector('#wind').innerHTML = `${json.windSpeed.toFixed(1)}km/h`;

    changeBackground(json.condition);
}

function changeBackground(condition) {
    const body = document.body;
    let gradient = '';

    const gradients = {
        'Clear': 'linear-gradient(135deg, #fceabb 0%, #f8b500 100%)', // Ensolarado/Limpo
        'Clouds': 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)', // Nublado
        'Rain': 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)',   // Chuva
        'Drizzle': 'linear-gradient(135deg, #7474bf 0%, #348ac7 100%)', // Garoa
        'Thunderstorm': 'linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)', // Tempestade
        'Snow': 'linear-gradient(135deg, #e6dada 0%, #274046 100%)',   // Neve
        'Mist': 'linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)',   // Névoa
    };

    gradient = gradients[condition] || 'linear-gradient(180deg, #5945e4 0%, #10026e 100%)';
    body.style.background = gradient;
    body.style.backgroundAttachment = 'fixed'; // Garante que o gradiente preencha a tela sem repetir
}

function showAlert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}