export type ChartType = 'bar' | 'line' | 'doughnut';

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderColor?: string;
  borderWidth?: number;
}

export interface ChartOptions {
  maxValue?: number;
  minValue?: number;
  formatValue?: (value: number) => string;
  showLegend?: boolean;
}

export interface ChartConfig {
  type: ChartType;
  labels: string[];
  datasets: ChartDataset[];
  options?: ChartOptions;
}

export class SimpleChart {
  private ctx: CanvasRenderingContext2D;
  private config: ChartConfig;
  private dpr: number;

  constructor(ctx: CanvasRenderingContext2D, config: ChartConfig) {
    this.ctx = ctx;
    this.config = config;
    this.dpr = window.devicePixelRatio || 1;
    this.setupCanvas();
    this.draw();
  }

  update(config: Partial<ChartConfig>) {
    this.config = { ...this.config, ...config } as ChartConfig;
    this.setupCanvas();
    this.draw();
  }

  destroy() {
    const { canvas } = this.ctx;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  private setupCanvas() {
    const { canvas } = this.ctx;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * this.dpr;
    canvas.height = rect.height * this.dpr;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(this.dpr, this.dpr);
  }

  private draw() {
    const { type } = this.config;
    if (type === 'bar') {
      this.drawBarChart();
    } else if (type === 'line') {
      this.drawLineChart();
    } else if (type === 'doughnut') {
      this.drawDoughnutChart();
    }
  }

  private drawAxes(padding: number, maxValue: number, minValue: number) {
    const ctx = this.ctx;
    const { canvas } = ctx;
    const { labels } = this.config;
    const width = canvas.width / this.dpr;
    const height = canvas.height / this.dpr;
    ctx.save();
    ctx.strokeStyle = '#E5E7EB';
    ctx.fillStyle = '#6B7280';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    const steps = 4;
    const stepValue = (maxValue - minValue) / steps;
    for (let i = 0; i <= steps; i += 1) {
      const value = minValue + stepValue * i;
      const y = this.valueToY(value, padding, height - padding, maxValue, minValue);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.stroke();
      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText(this.formatValue(value), 8, y + 4);
    }

    const xSpacing = (width - padding * 2) / labels.length;
    labels.forEach((label, index) => {
      const x = padding + xSpacing * index + xSpacing / 2;
      ctx.fillStyle = '#6B7280';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, height - padding + 16);
    });

    ctx.restore();
  }

  private drawBarChart() {
    const ctx = this.ctx;
    const { labels, datasets, options } = this.config;
    const padding = 40;
    const width = ctx.canvas.width / this.dpr;
    const height = ctx.canvas.height / this.dpr;
    const maxValue = options?.maxValue ?? Math.max(...datasets.flatMap((ds) => ds.data)) * 1.1;
    const minValue = options?.minValue ?? 0;

    ctx.clearRect(0, 0, width, height);
    this.drawAxes(padding, maxValue, minValue);

    const xSpacing = (width - padding * 2) / labels.length;
    const barGroupWidth = xSpacing * 0.7;
    const barWidth = barGroupWidth / datasets.length;

    datasets.forEach((dataset, datasetIndex) => {
      dataset.data.forEach((value, valueIndex) => {
        const x = padding + xSpacing * valueIndex + (xSpacing - barGroupWidth) / 2 + barWidth * datasetIndex;
        const y = this.valueToY(value, padding, height - padding, maxValue, minValue);
        const barHeight = height - padding - y;
        ctx.fillStyle = dataset.backgroundColor;
        const radius = 6;
        this.roundedRect(x, y, barWidth - 8, barHeight, radius);
      });
    });

    if (options?.showLegend !== false && datasets.length > 1) {
      this.drawLegend(datasets, padding, width);
    }
  }

  private drawLineChart() {
    const ctx = this.ctx;
    const { labels, datasets, options } = this.config;
    const padding = 40;
    const width = ctx.canvas.width / this.dpr;
    const height = ctx.canvas.height / this.dpr;
    const maxValue = options?.maxValue ?? Math.max(...datasets.flatMap((ds) => ds.data)) * 1.1;
    const minValue = options?.minValue ?? 0;

    ctx.clearRect(0, 0, width, height);
    this.drawAxes(padding, maxValue, minValue);

    const xSpacing = (width - padding * 2) / (labels.length - 1 || 1);

    datasets.forEach((dataset) => {
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = dataset.borderColor ?? dataset.backgroundColor;
      dataset.data.forEach((value, index) => {
        const x = padding + xSpacing * index;
        const y = this.valueToY(value, padding, height - padding, maxValue, minValue);
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();

      dataset.data.forEach((value, index) => {
        const x = padding + xSpacing * index;
        const y = this.valueToY(value, padding, height - padding, maxValue, minValue);
        ctx.fillStyle = dataset.backgroundColor;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    if (options?.showLegend !== false) {
      this.drawLegend(datasets, padding, width);
    }
  }

  private drawDoughnutChart() {
    const ctx = this.ctx;
    const { datasets, options } = this.config;
    const dataset = datasets[0];
    const width = ctx.canvas.width / this.dpr;
    const height = ctx.canvas.height / this.dpr;
    const radius = Math.min(width, height) / 2 - 20;
    const centerX = width / 2;
    const centerY = height / 2;
    const total = dataset.data.reduce((sum, value) => sum + value, 0);
    const safeTotal = total <= 0 ? dataset.data.length || 1 : total;
    let startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, width, height);

    dataset.data.forEach((value, index) => {
      const sliceAngle = (value / safeTotal) * Math.PI * 2;
      const endAngle = startAngle + sliceAngle;
      const color = Array.isArray(dataset.backgroundColor)
        ? dataset.backgroundColor[index] ?? '#007BFF'
        : dataset.backgroundColor;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.fillStyle = color;
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.arc(centerX, centerY, radius * 0.55, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fill();

      startAngle = endAngle;
    });

    if (options?.showLegend !== false) {
      this.drawLegend([dataset], 20, width);
    }
  }

  private drawLegend(datasets: ChartDataset[], padding: number, width: number) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = '11px Inter, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    let offsetX = padding;
    datasets.forEach((dataset) => {
      const swatch = Array.isArray(dataset.backgroundColor)
        ? dataset.backgroundColor[0]
        : dataset.backgroundColor;
      ctx.fillStyle = swatch;
      ctx.fillRect(offsetX, 12, 14, 14);
      ctx.fillStyle = '#4B5563';
      ctx.fillText(dataset.label, offsetX + 20, 19);
      offsetX += ctx.measureText(dataset.label).width + 60;
      if (offsetX > width - padding) {
        offsetX = padding;
      }
    });
    ctx.restore();
  }

  private valueToY(value: number, top: number, bottom: number, maxValue: number, minValue: number) {
    const clampedMax = Math.max(maxValue, minValue + 1);
    const ratio = (value - minValue) / (clampedMax - minValue);
    return bottom - ratio * (bottom - top);
  }

  private roundedRect(x: number, y: number, width: number, height: number, radius: number) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
  }

  private formatValue(value: number) {
    const { formatValue } = this.config.options ?? {};
    if (formatValue) {
      return formatValue(value);
    }
    if (Math.abs(value) >= 1_00_000) {
      return `${Math.round(value / 1_00_000)}L`;
    }
    if (Math.abs(value) >= 1_000) {
      return `${Math.round(value / 1_000)}K`;
    }
    return `${Math.round(value)}`;
  }
}

export function createSimpleChart(ctx: CanvasRenderingContext2D, config: ChartConfig) {
  return new SimpleChart(ctx, config);
}
