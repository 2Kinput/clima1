

export default async function getTempo({ cidade }) {
        if (!cidade || cidade.trim() === '') {
                throw new Error('Cidade inválida');
        }

        const name = encodeURIComponent(cidade.trim());

        // 1) Geocoding (Open-Meteo)
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=1&language=pt`;
        const geoResp = await fetch(geoUrl);
        if (!geoResp.ok) throw new Error('Falha ao buscar coordenadas');
        const geoJson = await geoResp.json();
        if (!geoJson.results || geoJson.results.length === 0) {
                throw new Error('Cidade não encontrada');
        }

        const place = geoJson.results[0];
        const { latitude, longitude, name: placeName, country } = place;

        // 2) Forecast (Open-Meteo)
        const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=America%2FSao_Paulo`;
        const fcResp = await fetch(forecastUrl);
        if (!fcResp.ok) throw new Error('Falha ao buscar previsão');
        const fcJson = await fcResp.json();

        return {
                place: `${placeName}, ${country}`,
                latitude,
                longitude,
                current: fcJson.current_weather || null,
                daily: fcJson.daily || null,
                raw: fcJson,
        };
}