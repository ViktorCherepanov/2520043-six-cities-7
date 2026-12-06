import {memo, useState} from 'react';
import {SortType} from '../../const';

const sortOptions: {value: SortType; label: string}[] = [
  {value: SortType.Popular, label: 'Popular'},
  {value: SortType.PriceLowToHigh, label: 'Price: low to high'},
  {value: SortType.PriceHighToLow, label: 'Price: high to low'},
  {value: SortType.TopRatedFirst, label: 'Top rated first'},
];

type SortingOptionsProps = {
  activeSortType: SortType;
  onSortTypeChange: (sortType: SortType) => void;
};

function SortingOptions({activeSortType, onSortTypeChange}: SortingOptionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activeLabel = sortOptions.find(
    (option) => option.value === activeSortType
  )?.label;

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {activeLabel}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={
          isOpen
            ? 'places__options places__options--custom places__options--opened'
            : 'places__options places__options--custom'
        }
      >
        {sortOptions.map((option) => (
          <li
            key={option.value}
            className={
              option.value === activeSortType
                ? 'places__option places__option--active'
                : 'places__option'
            }
            tabIndex={0}
            onClick={() => {
              onSortTypeChange(option.value);
              setIsOpen(false);
            }}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </form>
  );
}

const MemoizedSortingOptions = memo(SortingOptions);

export default MemoizedSortingOptions;
