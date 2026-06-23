import { useEffect, useRef } from 'react';
import { ChartConfig, createSimpleChart } from '../../services/charts/chartRenderer';

interface MaterialChartProps extends ChartConfig {
  className?: string;
}

export default function MaterialChart({ className = '', ...config }: MaterialChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<ReturnType<typeof createSimpleChart> | null>(null);
  const configRef = useRef<ChartConfig>({ ...config });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    chartRef.current = createSimpleChart(ctx, configRef.current);

    const observer = new ResizeObserver(() => {
      if (!chartRef.current) return;
      chartRef.current.update(configRef.current);
    });

    observer.observe(canvas);

    return () => {
      observer.disconnect();
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    configRef.current = { ...config };
    if (chartRef.current) {
      chartRef.current.update(config);
    }
  }, [config]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-64 ${className}`}
    />
  );
}
