// src/data/realWaterways.js
import geojson from './berlin-waterways-real.json';

export const waterways = geojson.features.map((feature, idx) => {
    const props = feature.properties;
    const coords = feature.geometry.coordinates;

    // Классифицируем тип (можно позже заменить на реальный скоринг)
    let type = 'good'; // по умолчанию
    let score = 85;

    if (props.name?.includes('Landwehr')) {
        type = 'medium';
        score = 72;
    } else if (props.name?.includes('Teltow')) {
        type = 'bad';
        score = 45;
    } else if (props.natural === 'water') {
        type = 'good';
        score = 92; // озёра — лучше
    }

    return {
        id: idx + 1,
        name: props.name || `Waterway ${idx + 1}`,
        type,
        score,
        coordinates: coords // уже [lon, lat]
    };
});