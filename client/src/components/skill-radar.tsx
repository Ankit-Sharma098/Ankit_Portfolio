import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from "recharts";
import { useTheme } from "@/lib/theme-provider";

const data = [
  { subject: "React/Next.js", A: 90, fullMark: 100 },
  { subject: "TypeScript", A: 85, fullMark: 100 },
  { subject: "Node.js", A: 80, fullMark: 100 },
  { subject: "Three.js", A: 65, fullMark: 100 },
  { subject: "UI/UX", A: 75, fullMark: 100 },
  { subject: "Database", A: 70, fullMark: 100 },
];

export default function SkillRadar() {
  const { raveMode } = useTheme();
  
  // Colors based on theme/rave mode
  const strokeColor = raveMode ? "#00ffff" : "#8b5cf6"; // Cyan or Violet
  const fillColor = raveMode ? "#ff00ff" : "#3b82f6";   // Magenta or Blue
  
  return (
    <div className="w-full h-[300px] md:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#333" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: "#9ca3af", fontSize: 12 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Skills"
            dataKey="A"
            stroke={strokeColor}
            strokeWidth={3}
            fill={fillColor}
            fillOpacity={0.4}
          />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
