import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  Graticule
} from "react-simple-maps";
import { scaleSequential } from "d3-scale";
import { interpolateBlues } from "d3-scale-chromatic";

// ACME Corp emissions data by country (in metric tons) - where ACME operates
const countryEmissions = {
  "United States of America": 2400, // Major operations in Silicon Valley, Austin, New York
  "USA": 2400, // Alternative name for US
  "United States": 2400, // Another alternative name for US
  "United Kingdom": 1245, // London headquarters, Manchester office
  "Germany": 892,  // Berlin, Frankfurt offices
  "Japan": 734,  // Tokyo, Osaka operations
  "Canada": 400,  // Toronto, Vancouver offices (reduced)
  "Australia": 489,  // Sydney, Melbourne operations
  "Singapore": 445,  // Asia-Pacific hub
  "France": 398,  // Paris office
  "India": 356,  // Bangalore, Mumbai development centers
  "Netherlands": 298,  // Amsterdam office
  "South Africa": 267,  // Cape Town, Johannesburg offices
  "Switzerland": 245,  // Zurich office
  "Chile": 198,  // Santiago office
  "Sweden": 189,  // Stockholm office
  "Norway": 167,  // Oslo operations
  "Finland": 134,  // Helsinki office
  "Denmark": 123   // Copenhagen office
};

const geoUrl = "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";

interface WorldEmissionsMapProps {
  data?: Record<string, number>;
}

export default function WorldEmissionsMap({ data = countryEmissions }: WorldEmissionsMapProps) {
  const maxEmission = Math.max(...Object.values(data));
  
  // Custom color mapping with high contrast for better visibility
  const getCountryColor = (emissions: number) => {
    if (emissions === 0) return "#e2e8f0";        // Light gray - clearly visible empty countries
    if (emissions < 200) return "#fed7aa";        // Light orange
    if (emissions < 400) return "#fb923c";        // Medium orange  
    if (emissions < 600) return "#ea580c";        // Dark orange
    if (emissions < 1000) return "#dc2626";       // Red
    return "#7f1d1d";                             // Dark red - highest emissions
  };

  return (
    <div className="w-full h-full overflow-hidden">
      <div className="w-full" style={{ height: '320px', overflow: 'hidden' }}>
        <ComposableMap
          projectionConfig={{
            rotate: [-10, 0, 0],
            scale: 130
          }}
          width={800}
          height={320}
          style={{ width: "100%", height: "100%" }}
        >
        <Sphere stroke="#E4E5E6" strokeWidth={0.5} id="sphere" fill="transparent" />
        <Graticule stroke="#E4E5E6" strokeWidth={0.5} />
        <Geographies geography={geoUrl}>
          {({ geographies }: any) =>
            geographies.map((geo: any) => {
              const countryName = geo.properties.name;
              const emissions = data[countryName] || 0;
              
              // Debug: show which countries have emissions data
              if (emissions > 0) {
                console.log('Found emissions for:', countryName, emissions);
              }
              
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getCountryColor(emissions)}
                  stroke="#94a3b8"
                  strokeWidth={0.8}
                  style={{
                    default: {
                      stroke: "#94a3b8",
                      strokeWidth: 0.8,
                      outline: "none",
                    },
                    hover: {
                      fill: "#3b82f6",
                      stroke: "#64748b",
                      strokeWidth: 1.0,
                      outline: "none",
                    },
                    pressed: {
                      fill: "#1d4ed8",
                      stroke: "#64748b",
                      strokeWidth: 1.0,
                      outline: "none",
                    },
                  }}
                  onMouseEnter={() => {
                    // You could add tooltip functionality here
                  }}
                />
              );
            })
          }
        </Geographies>
        </ComposableMap>
      </div>
      
      {/* Legend */}
      <div className="mt-4 space-y-2">
        <h4 className="text-sm font-medium text-gray-700 text-center">ACME Corp CO₂ Emissions (tCO₂e)</h4>
        <div className="flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#fed7aa' }}></div>
            <span className="text-xs text-gray-600">100-200</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#fb923c' }}></div>
            <span className="text-xs text-gray-600">200-400</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#ea580c' }}></div>
            <span className="text-xs text-gray-600">400-600</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#dc2626' }}></div>
            <span className="text-xs text-gray-600">600-1000</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#7f1d1d' }}></div>
            <span className="text-xs text-gray-600">1000+</span>
          </div>
        </div>
      </div>
    </div>
  );
}