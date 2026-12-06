import PlaceCard, {PlaceCardType} from '../place-card/place-card.tsx';
import {Offer} from '../../types/offer';

type OffersListProps = {
  offers: Offer[];
  cardType?: PlaceCardType;
  onMouseEnter?: (id: string) => void;
  onMouseLeave?: () => void;
}

function OffersList({offers, cardType = 'cities', onMouseEnter, onMouseLeave}: OffersListProps) {
  return (
    <>
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          cardType={cardType}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />
      ))}
    </>
  );
}

export default OffersList;
