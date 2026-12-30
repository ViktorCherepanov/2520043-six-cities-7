import {useSelector} from 'react-redux';
import Review from '../review/review.tsx';
import ReviewForm from '../review-form/review-form.tsx';
import {AuthorizationStatus} from '../../const';
import {Review as ReviewType} from '../../types/review';
import {RootState} from '../../store';

type ReviewsListProps = {
  reviews: ReviewType[];
  offerId: string;
};

function ReviewsList({reviews, offerId}: ReviewsListProps) {
  const authorizationStatus = useSelector(
    (state: RootState) => state.userProcess.authorizationStatus
  );
  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  return (
    <section className="offer__reviews reviews">
      <h2 className="reviews__title">Reviews &middot;
        <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <Review key={review.id} review={review} />
        ))}
      </ul>
      {isAuthorized && <ReviewForm offerId={offerId} />}
    </section>
  );
}

export default ReviewsList;
