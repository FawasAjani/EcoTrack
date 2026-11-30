
import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef,
  ElementRef,
  ViewChild
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Activity, ActivityService } from '../services/activity';
import { FoodEntry, FoodService } from '../services/food.service';
import {
  ElectricityEntry,
  ElectricityService
} from '../services/electricity.service';
import {
  Chart,
  ChartConfiguration,
  registerables
} from 'chart.js';

Chart.register(...registerables);

interface DailyEmissionSummary {
  label: string;
  date: string;
  co2: number;
  co2e: number;
  hasCo2Data: boolean;
  hasCo2eData: boolean;
  activityCount: number;
  foodEntryCount: number;
  electricityEntryCount: number;
}

type ChartChoice =
  | 'bar'
  | 'line'
  | 'pie'
  | 'doughnut'
  | 'area'
  | 'horizontalBar'
  | 'stackedBar';

@Component({
  selector: 'app-weekly-summary',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './weekly-summary.html',
  styleUrl: './weekly-summary.css'
})
export class WeeklySummary implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('weeklyChart')
  weeklyChartCanvas?: ElementRef<HTMLCanvasElement>;

  activities: Activity[] = [];
  foodEntries: FoodEntry[] = [];
  electricityEntries: ElectricityEntry[] = [];

  isLoading = false;
  errorMessage = '';

  activityErrorMessage = '';
  foodErrorMessage = '';
  electricityErrorMessage = '';

  selectedChart: ChartChoice = 'bar';
  selectedEmissionMetric: 'co2' | 'co2e' = 'co2';

  showChartEmptyState = false;

  private chart?: Chart;
  private viewReady = false;

  readonly chartOptions: { label: string; value: ChartChoice }[] = [
    { label: 'Bar Chart', value: 'bar' },
    { label: 'Line Chart', value: 'line' },
    { label: 'Pie Chart', value: 'pie' },
    { label: 'Doughnut Chart', value: 'doughnut' },
    { label: 'Area Chart', value: 'area' },
    { label: 'Horizontal Bar Chart', value: 'horizontalBar' },
    { label: 'Stacked Bar Chart', value: 'stackedBar' }
  ];

  readonly weekDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  constructor(
    private activityService: ActivityService,
    private foodService: FoodService,
    private electricityService: ElectricityService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {
    await this.loadWeeklyData();
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.renderChart();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  async loadWeeklyData(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    this.activityErrorMessage = '';
    this.foodErrorMessage = '';
    this.electricityErrorMessage = '';

    this.chart?.destroy();
    this.chart = undefined;

    const results = await Promise.allSettled([
      this.activityService.getActivities(),
      this.foodService.getFoodEntries(),
      this.electricityService.getElectricityEntries()
    ]);

    if (results[0].status === 'fulfilled') {
      this.activities = results[0].value;
    } else {
      console.error('Unable to load weekly activities:', results[0].reason);
      this.activities = [];
      this.activityErrorMessage = 'Unable to load activity history.';
    }

    if (results[1].status === 'fulfilled') {
      this.foodEntries = results[1].value;
    } else {
      console.error('Unable to load weekly food entries:', results[1].reason);
      this.foodEntries = [];
      this.foodErrorMessage = 'Unable to load food history.';
    }

    if (results[2].status === 'fulfilled') {
      this.electricityEntries = results[2].value;
    } else {
      console.error(
        'Unable to load weekly electricity entries:',
        results[2].reason
      );
      this.electricityEntries = [];
      this.electricityErrorMessage = 'Unable to load electricity history.';
    }

    if (results.every(result => result.status === 'rejected')) {
      this.errorMessage = 'Unable to load your weekly data. Please try again.';
    }

    this.isLoading = false;
    this.cdr.detectChanges();
    this.renderChart();
  }

  // Retain the old method name if the template uses it for the Retry button.
  async loadActivities(): Promise<void> {
    await this.loadWeeklyData();
  }

  onChartChange(value: string): void {
    this.selectedChart = value as ChartChoice;
    this.renderChart();
  }

  onEmissionMetricChange(value: string): void {
    if (value !== 'co2' && value !== 'co2e') {
      return;
    }

    this.selectedEmissionMetric = value;
    this.renderChart();
  }

  private normaliseDate(date: string): string {
    return String(date ?? '').trim().slice(0, 10);
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private get startOfWeek(): Date {
    const today = new Date();

    const start = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const day = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - day);

    return start;
  }

  private isInCurrentWeek(date: string): boolean {
    const start = this.formatDate(this.startOfWeek);

    const endDate = new Date(this.startOfWeek);
    endDate.setDate(endDate.getDate() + 7);

    const end = this.formatDate(endDate);
    const normalised = this.normaliseDate(date);

    return normalised >= start && normalised < end;
  }

  get weeklyActivities(): Activity[] {
    return this.activities.filter(activity =>
      this.isInCurrentWeek(activity.date)
    );
  }

  get weeklyFoodEntries(): FoodEntry[] {
    return this.foodEntries.filter(entry =>
      this.isInCurrentWeek(entry.activity_date)
    );
  }

  get weeklyElectricityEntries(): ElectricityEntry[] {
    return this.electricityEntries.filter(entry =>
      this.isInCurrentWeek(entry.activity_date)
    );
  }

  get weeklyActivityCount(): number {
    return this.weeklyActivities.length;
  }

  get weeklyFoodEntryCount(): number {
    return this.weeklyFoodEntries.length;
  }

  get weeklyElectricityEntryCount(): number {
    return this.weeklyElectricityEntries.length;
  }

  get weeklyRecordCount(): number {
    return this.weeklyActivityCount +
      this.weeklyFoodEntryCount +
      this.weeklyElectricityEntryCount;
  }

  get activitiesWithUnavailableEmissions(): number {
    return this.weeklyActivities.filter(activity =>
      activity.emissionsKgCo2 === null &&
      activity.emissionsKgCo2e === null
    ).length;
  }

  get totalWeeklyCo2(): number | null {
    const activityRecords = this.weeklyActivities.filter(
      activity => activity.emissionsKgCo2 !== null
    );

    const electricityRecords = this.weeklyElectricityEntries;

    if (
      activityRecords.length === 0 &&
      electricityRecords.length === 0
    ) {
      return null;
    }

    const activityTotal = activityRecords.reduce(
      (total, activity) => total + activity.emissionsKgCo2!,
      0
    );

    const electricityTotal = electricityRecords.reduce(
      (total, entry) => total + entry.emissions_kg_co2,
      0
    );

    return activityTotal + electricityTotal;
  }

  get totalWeeklyCo2e(): number | null {
    const activityRecords = this.weeklyActivities.filter(
      activity => activity.emissionsKgCo2e !== null
    );

    const foodRecords = this.weeklyFoodEntries;

    if (activityRecords.length === 0 && foodRecords.length === 0) {
      return null;
    }

    const activityTotal = activityRecords.reduce(
      (total, activity) => total + activity.emissionsKgCo2e!,
      0
    );

    const foodTotal = foodRecords.reduce(
      (total, entry) => total + entry.emissions_kg_co2e,
      0
    );

    return activityTotal + foodTotal;
  }

  get totalWeeklyFoodQuantityGrams(): number {
    return this.weeklyFoodEntries.reduce(
      (total, entry) => total + entry.quantity_grams,
      0
    );
  }

  get totalWeeklyElectricityKwh(): number {
    return this.weeklyElectricityEntries.reduce(
      (total, entry) => total + entry.quantity_kwh,
      0
    );
  }

  get averageDailyCo2(): number | null {
    return this.totalWeeklyCo2 === null
      ? null
      : this.totalWeeklyCo2 / 7;
  }

  get averageDailyCo2e(): number | null {
    return this.totalWeeklyCo2e === null
      ? null
      : this.totalWeeklyCo2e / 7;
  }

  get dailyEmissions(): DailyEmissionSummary[] {
    const start = this.startOfWeek;

    return this.weekDays.map((label, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);

      const dateString = this.formatDate(date);

      const dayActivities = this.weeklyActivities.filter(
        activity => this.normaliseDate(activity.date) === dateString
      );

      const dayFoodEntries = this.weeklyFoodEntries.filter(
        entry => this.normaliseDate(entry.activity_date) === dateString
      );

      const dayElectricityEntries = this.weeklyElectricityEntries.filter(
        entry => this.normaliseDate(entry.activity_date) === dateString
      );

      const co2Activities = dayActivities.filter(
        activity => activity.emissionsKgCo2 !== null
      );

      const co2eActivities = dayActivities.filter(
        activity => activity.emissionsKgCo2e !== null
      );

      const co2 = co2Activities.reduce(
        (total, activity) => total + activity.emissionsKgCo2!,
        0
      );

      const electricityCo2 = dayElectricityEntries.reduce(
        (total, entry) => total + entry.emissions_kg_co2,
        0
      );

      const co2e = co2eActivities.reduce(
        (total, activity) => total + activity.emissionsKgCo2e!,
        0
      );

      const foodCo2e = dayFoodEntries.reduce(
        (total, entry) => total + entry.emissions_kg_co2e,
        0
      );

      return {
        label,
        date: dateString,
        co2: co2 + electricityCo2,
        co2e: co2e + foodCo2e,
        hasCo2Data:
          co2Activities.length > 0 || dayElectricityEntries.length > 0,
        hasCo2eData:
          co2eActivities.length > 0 || dayFoodEntries.length > 0,
        activityCount: dayActivities.length,
        foodEntryCount: dayFoodEntries.length,
        electricityEntryCount: dayElectricityEntries.length
      };
    });
  }

  private renderChart(): void {
    if (
      !this.viewReady ||
      !this.weeklyChartCanvas ||
      this.isLoading
    ) {
      return;
    }

    this.chart?.destroy();
    this.chart = undefined;
    this.showChartEmptyState = false;

    const canvas = this.weeklyChartCanvas.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    const daily = this.dailyEmissions;
    const labels = daily.map(day => day.label);

    const co2Data = daily.map(day =>
      day.hasCo2Data ? day.co2 : null
    );

    const co2eData = daily.map(day =>
      day.hasCo2eData ? day.co2e : null
    );

    const baseOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom' as const
        }
      }
    };

    let config: ChartConfiguration;

    switch (this.selectedChart) {
      case 'pie':
      case 'doughnut': {
        const categories = new Map<string, number>();

        if (this.selectedEmissionMetric === 'co2') {
          this.weeklyActivities.forEach(activity => {
            if (activity.emissionsKgCo2 !== null) {
              const category = activity.type || 'Transport';

              categories.set(
                category,
                (categories.get(category) ?? 0) + activity.emissionsKgCo2
              );
            }
          });

          this.weeklyElectricityEntries.forEach(entry => {
            categories.set(
              'Electricity',
              (categories.get('Electricity') ?? 0) +
                entry.emissions_kg_co2
            );
          });
        } else {
          this.weeklyActivities.forEach(activity => {
            if (activity.emissionsKgCo2e !== null) {
              const category = activity.type || 'Transport';

              categories.set(
                category,
                (categories.get(category) ?? 0) + activity.emissionsKgCo2e
              );
            }
          });

          this.weeklyFoodEntries.forEach(entry => {
            categories.set(
              'Food',
              (categories.get('Food') ?? 0) +
                entry.emissions_kg_co2e
            );
          });
        }

        const hasPositiveEmissions = Array.from(categories.values())
          .some(value => value > 0);

        if (!hasPositiveEmissions) {
          this.showChartEmptyState = true;
          return;
        }

        config = {
          type: this.selectedChart,
          data: {
            labels: Array.from(categories.keys()),
            datasets: [{
              label: this.selectedEmissionMetric === 'co2'
                ? 'CO₂ (kg)'
                : 'CO₂e (kg)',
              data: Array.from(categories.values()),
              backgroundColor: [
                '#198754', '#73b98a', '#a5d6a7',
                '#4caf50', '#81c784', '#c8e6c9'
              ],
              borderWidth: 1
            }]
          },
          options: {
            ...baseOptions,
            plugins: {
              ...baseOptions.plugins,
              legend: {
                display: true,
                position: 'right'
              }
            }
          }
        };
        break;
      }

      case 'horizontalBar':
      case 'stackedBar': {
        config = {
          type: 'bar',
          data: {
            labels,
            datasets: [
              {
                label: 'CO₂ (kg)',
                data: co2Data,
                backgroundColor: '#198754'
              },
              {
                label: 'CO₂e (kg)',
                data: co2eData,
                backgroundColor: '#a5d6a7'
              }
            ]
          },
          options: {
            ...baseOptions,
            indexAxis: this.selectedChart === 'horizontalBar' ? 'y' : 'x',
            scales: {
              x: {
                stacked: this.selectedChart === 'stackedBar'
              },
              y: {
                stacked: this.selectedChart === 'stackedBar',
                beginAtZero: true
              }
            }
          }
        };
        break;
      }

      case 'line':
      case 'area': {
        config = {
          type: 'line',
          data: {
            labels,
            datasets: [
              {
                label: 'CO₂ (kg)',
                data: co2Data,
                borderColor: '#198754',
                backgroundColor: 'rgba(25, 135, 84, 0.18)',
                fill: this.selectedChart === 'area',
                tension: 0.3,
                spanGaps: false
              },
              {
                label: 'CO₂e (kg)',
                data: co2eData,
                borderColor: '#8bcf9d',
                backgroundColor: 'rgba(139, 207, 157, 0.18)',
                fill: this.selectedChart === 'area',
                tension: 0.3,
                spanGaps: false
              }
            ]
          },
          options: {
            ...baseOptions,
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        };
        break;
      }

      default: {
        config = {
          type: 'bar',
          data: {
            labels,
            datasets: [
              {
                label: 'CO₂ (kg)',
                data: co2Data,
                backgroundColor: '#198754'
              },
              {
                label: 'CO₂e (kg)',
                data: co2eData,
                backgroundColor: '#a5d6a7'
              }
            ]
          },
          options: {
            ...baseOptions,
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        };
      }
    }

    this.chart = new Chart(context, config);
  }
}
