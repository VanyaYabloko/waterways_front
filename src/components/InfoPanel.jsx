import { leaderboardData } from '../data/waterways';

const InfoPanel = ({ selectedRoute, onRouteVisibilityChange, visibleRoutes }) => {
    const currentScore = selectedRoute?.score || 83;
    const currentType = selectedRoute?.type || 'good';
    const credits = Math.floor(currentScore / 7);

    const getScoreText = (type) => {
        const texts = {
            good: 'Good',
            medium: 'Medium',
            bad: 'Bad'
        };
        return texts[type] || 'Good';
    };

    return (
        <div className="info-panel">
            <div className="score-section">
                <div className="score-value">{currentScore}</div>
                <div className="score-text">Your Route Score: {getScoreText(currentType)}</div>
            </div>

            <div className="credits-section">
                <div className="credits-value">+{credits}</div>
                <div className="credits-text">Civic Credits Earned</div>
            </div>

            <div className="panel-section">
                <div className="section-title">Route Legend</div>
                <div className="legend-item">
                    <div className="color-box good"></div>
                    <div>Good (80-100) - Minimal Impact</div>
                </div>
                <div className="legend-item">
                    <div className="color-box medium"></div>
                    <div>Medium (60-79) - Moderate Impact</div>
                </div>
                <div className="legend-item">
                    <div className="color-box bad"></div>
                    <div>Bad (0-59) - High Impact</div>
                </div>
            </div>

            <div className="panel-section">
                <div className="section-title">Route Leaderboard</div>
                {leaderboardData.map(item => (
                    <div key={item.id} className="leaderboard-item">
                        <div className="rank">{item.rank}</div>
                        <div className="name">{item.name}</div>
                        <div className="score">{item.score}</div>
                    </div>
                ))}
            </div>

            <div className="explanation">
                Score is computed from Copernicus NDWI + waterway sensitivity analysis.
                Higher scores indicate lower environmental impact.
            </div>

            <div className="footer">
                Powered by Copernicus + OSM | Race_Publica
            </div>
        </div>
    );
};

export default InfoPanel;