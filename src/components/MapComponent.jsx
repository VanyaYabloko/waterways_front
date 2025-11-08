import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from 'react-leaflet';
/*import { useState } from 'react';*/
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapComponent = ({
                          waterways,
                          selectedRoute,
                          onRouteSelect,
                          visibleRoutes,
                          routeControls
                      }) => {
    /*const [map, setMap] = useState(null);*/

    const getRouteStyle = (type, isSelected = false) => {
        const baseStyles = {
            good: { color: '#10b981', weight: 5, opacity: 0.6 },
            medium: { color: '#f59e0b', weight: 5, opacity: 0.6 },
            bad: { color: '#ef4444', weight: 5, opacity: 0.6 }
        };

        const selectedStyles = {
            good: { color: '#059669', weight: 8, opacity: 1 }, // Темнее + жирнее
            medium: { color: '#d97706', weight: 8, opacity: 1 },
            bad: { color: '#dc2626', weight: 8, opacity: 1 }
        };

        const style = isSelected ? selectedStyles[type] || selectedStyles.good : baseStyles[type] || baseStyles.good;

        return style;
    };

    const markers = [
        /*{ position: [52.520, 13.405], title: "Museum Island" },
        { position: [52.518, 13.400], title: "Berlin Cathedral" },
        { position: [52.516, 13.382], title: "Reichstag Building" },
        { position: [52.505, 13.369], title: "Potsdamer Platz" },*/
    ];

    const filteredWaterways = waterways.filter(waterway =>
        visibleRoutes[waterway.type]
    );

    const getRouteDescription = (waterway) => {
        if (waterway.type === 'good') {
            return "Low environmental impact with minimal disruption to sensitive areas.";
        } else if (waterway.type === 'medium') {
            return "Moderate environmental impact with some disruption to sensitive ecosystems.";
        } else {
            return "High environmental impact with significant disruption to sensitive waterways.";
        }
    };

    return (
        <div className="map-container">
            <MapContainer
                center={[52.52, 13.40]}
                zoom={12}
                style={{ height: '100%', width: '100%' }}
                /*ref={setMap}*/
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />

                {/* 🌊 Все маршруты — как GeoJSON */}
                {filteredWaterways.map(waterway => {
                    const isSelected = selectedRoute?.id === waterway.id;

                    return (
                        <GeoJSON
                            key={waterway.id}
                            data={{
                                type: "Feature",
                                geometry: {
                                    type: "LineString",
                                    coordinates: waterway.coordinates
                                },
                                properties: {
                                    type: waterway.type,
                                    id: waterway.id,
                                    name: waterway.name,
                                    score: waterway.score
                                }
                            }}
                            style={(feature) => getRouteStyle(feature.properties.type, isSelected)}
                            eventHandlers={{
                                click: () => onRouteSelect(waterway)
                            }}
                        />
                    );
                })}

                {markers.map((marker, index) => (
                    <Marker key={index} position={marker.position}>
                        <Popup>{marker.title}</Popup>
                    </Marker>
                ))}
            </MapContainer>

            <div className="map-controls">
                <div className="control-title">Route Visibility</div>
                <div className="control-group">
                    {routeControls}
                </div>
            </div>

            {selectedRoute && (
                <div className="route-info">
                    <div className="route-title">Current Route: {selectedRoute.name}</div>
                    <div className="route-desc">
                        Score: {selectedRoute.score} ({selectedRoute.type}) - {getRouteDescription(selectedRoute)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MapComponent;