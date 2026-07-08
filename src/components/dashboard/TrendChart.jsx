import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from 'recharts';

/** HCPS brand + semantic accents from the technical plan tokens. */
export const CHART_COLORS = {
  navy: '#004080',
  navyMid: '#1A5F9E',
  teal: '#007A87',
  ai: '#3D6FA3',
  success: '#1E7B4D',
  warning: '#B5651D',
  danger: '#B3261E',
  slate: '#5C6570',
};

const MULTI = [
  CHART_COLORS.navy,
  CHART_COLORS.teal,
  CHART_COLORS.warning,
  CHART_COLORS.success,
  CHART_COLORS.ai,
  CHART_COLORS.danger,
  CHART_COLORS.navyMid,
  CHART_COLORS.slate,
];

export default function TrendChart({
  data,
  type = 'bar',
  xKey,
  yKey,
  yKeys,
  title,
  height = 260,
  colors,
  colorByPoint = false,
}) {
  const keys = yKeys || (yKey ? [yKey] : ['value']);
  const palette = colors?.length ? colors : MULTI;

  return (
    <div className="card">
      {title && <h3 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        {type === 'line' ? (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F2" />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            {keys.map((k, i) => (
              <Line
                key={k}
                type="monotone"
                dataKey={k}
                stroke={palette[i % palette.length]}
                strokeWidth={2.5}
                dot={{ fill: palette[i % palette.length], r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        ) : (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F2" />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            {keys.map((k, i) => (
              <Bar
                key={k}
                dataKey={k}
                fill={palette[i % palette.length]}
                radius={[4, 4, 0, 0]}
              >
                {colorByPoint &&
                  data.map((_, idx) => (
                    <Cell key={`${k}-${idx}`} fill={palette[idx % palette.length]} />
                  ))}
              </Bar>
            ))}
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
