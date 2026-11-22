import * as Slider from '@radix-ui/react-slider';
import { Search } from 'lucide-react';
import {
  getPlaceCategoryLabel,
  getPlaceRecommendationLabel,
  PLACE_RECOMMENDATION_LEVELS,
  PlaceRecommendation,
} from '@/src/entities/place';
import { cn } from '@/src/shared/lib';
import {
  getRecommendationBounds,
  type PlaceFilters as PlaceFiltersValue,
} from '../model/place-filters';

type PlaceFiltersProps = {
  categories: string[];
  value: PlaceFiltersValue;
  onChange: (value: PlaceFiltersValue) => void;
};

export function PlaceFilters({
  categories,
  value,
  onChange,
}: PlaceFiltersProps) {
  const [from, to] = getRecommendationBounds(value.recommendations);
  const bounds = [
    { label: 'От', value: from },
    { label: 'До', value: to },
  ];

  return (
    <div className="grid shrink-0 gap-3 border-b border-border px-3.5 py-3 map:p-4">
      <label className="flex min-w-0 items-center gap-2 rounded-[5px] border border-border bg-surface px-2.5 py-2.5 text-muted-foreground focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-primary">
        <Search size={17} className="shrink-0" aria-hidden="true" />
        <span className="sr-only">Поиск мест</span>
        <input
          type="search"
          className="w-full min-w-0 border-0 bg-transparent text-[13px] text-foreground outline-none"
          placeholder="Название или адрес"
          value={value.query}
          onChange={(event) =>
            onChange({ ...value, query: event.target.value })
          }
        />
      </label>
      <div className="grid gap-2.5">
        <label className="grid min-w-0 gap-1.5 text-[11px] font-semibold text-muted-foreground">
          Категория
          <select
            className="w-full min-w-0 rounded border border-border bg-background p-2 text-xs font-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            value={value.category}
            onChange={(event) =>
              onChange({ ...value, category: event.target.value })
            }
          >
            <option value="">Все категории</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {getPlaceCategoryLabel(category)}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-[11px] font-semibold text-muted-foreground">
            Рекомендации
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {bounds.map((bound) => (
              <div key={bound.label} className="grid min-w-0 gap-1">
                <span className="text-[10px] text-muted-foreground">
                  {bound.label}
                </span>
                <output className="min-h-8 text-xs leading-4 text-foreground">
                  {getPlaceRecommendationLabel(bound.value)}
                </output>
              </div>
            ))}
          </div>
          <div className="px-3">
            {/* Allow thumb swaps so equal bounds can be dragged apart either way. */}
            <Slider.Root
              className="relative flex h-10 w-full cursor-pointer touch-none select-none items-center"
              min={PlaceRecommendation.Ordinary}
              max={PlaceRecommendation.WorthTrip}
              step={1}
              minStepsBetweenThumbs={0}
              value={[from, to]}
              onValueChange={([nextFrom, nextTo]) => {
                if (nextFrom === undefined || nextTo === undefined) return;

                onChange({
                  ...value,
                  recommendations: PLACE_RECOMMENDATION_LEVELS.filter(
                    (level) => level >= nextFrom && level <= nextTo,
                  ),
                });
              }}
            >
              <Slider.Track className="relative h-1.5 grow rounded-full bg-border">
                <Slider.Range className="absolute h-full rounded-full bg-primary" />
              </Slider.Track>
              {bounds.map((bound) => (
                <Slider.Thumb
                  key={bound.label}
                  aria-label={`Рекомендации ${bound.label.toLowerCase()}`}
                  aria-valuetext={getPlaceRecommendationLabel(bound.value)}
                  title={`${bound.label}: ${getPlaceRecommendationLabel(bound.value)}`}
                  className="relative block size-5 cursor-grab rounded-full border-2 border-primary bg-background shadow-sm outline-none after:absolute after:-inset-3 after:rounded-full hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:cursor-grabbing"
                />
              ))}
            </Slider.Root>
            <div
              className="grid min-h-8 grid-cols-4 gap-2 text-[10px] leading-3.5"
              aria-hidden="true"
            >
              {PLACE_RECOMMENDATION_LEVELS.map((level) => (
                <span
                  key={level}
                  className={cn(
                    'min-w-0 text-center wrap-anywhere',
                    level >= from && level <= to
                      ? 'font-semibold text-primary'
                      : 'text-muted-foreground',
                  )}
                >
                  {getPlaceRecommendationLabel(level)}
                </span>
              ))}
            </div>
          </div>
        </fieldset>
      </div>
    </div>
  );
}
