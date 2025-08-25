import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  Graticule
} from "react-simple-maps";
import { scaleSequential } from "d3-scale";
import { interpolateBlues } from "d3-scale-chromatic";

// Mock data for CO2 emissions by country (in metric tons)
const countryEmissions = {
  USA: 5416,
  CHN: 10065,
  IND: 2654,
  RUS: 1711,
  JPN: 1162,
  DEU: 759,
  IRN: 729,
  SAU: 672,
  KOR: 616,
  CAN: 573,
  IDN: 568,
  ZAF: 476,
  MEX: 475,
  TUR: 448,
  AUS: 417,
  BRA: 394,
  GBR: 379,
  POL: 342,
  FRA: 330,
  ITA: 330,
  UKR: 323,
  THA: 323,
  EGY: 249,
  ARG: 201,
  MYS: 254,
  NLD: 162,
  UAE: 234,
  VNM: 282,
  KAZ: 257,
  PAK: 244
};

const geoUrl = "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";

interface WorldEmissionsMapProps {
  data?: Record<string, number>;
}

export default function WorldEmissionsMap({ data = countryEmissions }: WorldEmissionsMapProps) {
  const maxEmission = Math.max(...Object.values(data));
  const colorScale = scaleSequential(interpolateBlues).domain([0, maxEmission]);

  return (
    <div className="w-full h-full">
      <ComposableMap
        projectionConfig={{
          rotate: [-10, 0, 0],
          scale: 130
        }}
        width={800}
        height={400}
        style={{ width: "100%", height: "auto" }}
      >
        <Sphere stroke="#E4E5E6" strokeWidth={0.5} id="sphere" fill="transparent" />
        <Graticule stroke="#E4E5E6" strokeWidth={0.5} />
        <Geographies geography={geoUrl}>
          {({ geographies }: any) =>
            geographies.map((geo: any) => {
              const countryCode = geo.properties.ISO_A3;
              const emissions = data[countryCode] || 0;
              
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={emissions > 0 ? colorScale(emissions) : "#F5F4F6"}
                  stroke="#FFFFFF"
                  strokeWidth={0.5}
                  style={{
                    default: {
                      stroke: "#FFFFFF",
                      strokeWidth: 0.5,
                      outline: "none",
                    },
                    hover: {
                      fill: "#3b82f6",
                      stroke: "#FFFFFF",
                      strokeWidth: 0.75,
                      outline: "none",
                    },
                    pressed: {
                      fill: "#1d4ed8",
                      stroke: "#FFFFFF",
                      strokeWidth: 0.75,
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
      
      {/* Legend */}
      <div className="mt-4 flex items-center justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-100 border border-gray-200"></div>
          <span className="text-xs text-gray-600">Low</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-300 border border-gray-200"></div>
          <span className="text-xs text-gray-600">Medium</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-600 border border-gray-200"></div>
          <span className="text-xs text-gray-600">High</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-900 border border-gray-200"></div>
          <span className="text-xs text-gray-600">Very High</span>
        </div>
      </div>
    </div>
  );
}