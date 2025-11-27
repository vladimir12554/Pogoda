document.addEventListener('DOMContentLoaded', function() {
    const citySelect = document.getElementById('citySelect');
    const getWeatherBtn = document.getElementById('getWeather');
    const weatherInfo = document.getElementById('weatherInfo');
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    
    const cityName = document.getElementById('cityName');
    const weatherIcon = document.getElementById('weatherIcon');
    const temperature = document.getElementById('temperature');
    const weatherDescription = document.getElementById('weatherDescription');
    const feelsLike = document.getElementById('feelsLike');
    const humidity = document.getElementById('humidity');
    const pressure = document.getElementById('pressure');
    const windSpeed = document.getElementById('windSpeed');
    
    const apiKey = '50011caf8f061c01e3263278fe6b9228';
    
    getWeatherBtn.addEventListener('click', function() {
        const selectedCity = citySelect.value;
        
        if (!selectedCity) {
            alert('Пожалуйста, выберите город');
            return;
        }
        
        loading.style.display = 'block';
        weatherInfo.style.display = 'none';
        error.style.display = 'none';
        
        if (apiKey === '50011caf8f061c01e3263278fe6b9228') {
            setTimeout(() => {
                displayWeatherData(generateMockData(selectedCity));
            }, 1000);
        } else {
            fetchWeatherData(selectedCity);
        }
    });
    
    function fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`;
        
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Ошибка сети');
                }
                return response.json();
            })
            .then(data => {
                displayWeatherData(data);
            })
            .catch(err => {
                console.error('Ошибка:', err);
                loading.style.display = 'none';
                error.style.display = 'block';
            });
    }
    
    function displayWeatherData(data) {
        loading.style.display = 'none';
        
        cityName.textContent = data.name;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        weatherDescription.textContent = data.weather[0].description;
        feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        humidity.textContent = `${data.main.humidity}%`;
        pressure.textContent = `${data.main.pressure} hPa`;
        windSpeed.textContent = `${data.wind.speed} м/с`;
        
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.alt = data.weather[0].description;
        
        weatherInfo.style.display = 'block';
    }
    
    function generateMockData(city) {
        const mockTemps = {
            'Moscow': { temp: 15, feels_like: 13 },
            'Saint Petersburg': { temp: 12, feels_like: 10 },
            'Novosibirsk': { temp: 8, feels_like: 5 },
            'Yekaterinburg': { temp: 10, feels_like: 8 },
            'Kazan': { temp: 14, feels_like: 12 },
            'Nizhny Novgorod': { temp: 13, feels_like: 11 },
            'Chelyabinsk': { temp: 9, feels_like: 7 },
            'Samara': { temp: 16, feels_like: 14 },
            'Omsk': { temp: 7, feels_like: 4 },
            'Rostov-on-Don': { temp: 18, feels_like: 16 }
        };
        
        const weatherConditions = [
            { main: 'Ясно', description: 'ясно', icon: '01d' },
            { main: 'Облачно', description: 'облачно с прояснениями', icon: '02d' },
            { main: 'Пасмурно', description: 'пасмурно', icon: '03d' },
            { main: 'Дождь', description: 'небольшой дождь', icon: '10d' }
        ];
        
        const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const tempData = mockTemps[city] || { temp: 15, feels_like: 13 };
        
        return {
            name: getRussianCityName(city),
            main: {
                temp: tempData.temp,
                feels_like: tempData.feels_like,
                pressure: 1013 + Math.floor(Math.random() * 20),
                humidity: 40 + Math.floor(Math.random() * 40)
            },
            weather: [randomCondition],
            wind: {
                speed: (1 + Math.random() * 10).toFixed(1)
            }
        };
    }
    
    function getRussianCityName(englishName) {
        const cityNames = {
            'Moscow': 'Москва',
            'Saint Petersburg': 'Санкт-Петербург',
            'Novosibirsk': 'Новосибирск',
            'Yekaterinburg': 'Екатеринбург',
            'Kazan': 'Казань',
            'Nizhny Novgorod': 'Нижний Новгород',
            'Chelyabinsk': 'Челябинск',
            'Samara': 'Самара',
            'Omsk': 'Омск',
            'Rostov-on-Don': 'Ростов-на-Дону'
        };
        
        return cityNames[englishName] || englishName;
    }
});