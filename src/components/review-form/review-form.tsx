import {ChangeEvent, FormEvent, Fragment, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {postCommentAction} from '../../store/api-actions';
import {AppDispatch, RootState} from '../../store';

const ratingTitles: Record<number, string> = {
  5: 'perfect',
  4: 'good',
  3: 'not bad',
  2: 'badly',
  1: 'terribly',
};

const MIN_COMMENT_LENGTH = 50;
const MAX_COMMENT_LENGTH = 300;

type ReviewFormProps = {
  offerId: string;
};

function ReviewForm({offerId}: ReviewFormProps) {
  const [formData, setFormData] = useState({
    rating: 0,
    review: '',
  });
  const [isError, setIsError] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const isCommentSending = useSelector(
    (state: RootState) => state.offersData.isCommentSending
  );

  const isValid =
    formData.rating !== 0 &&
    formData.review.length >= MIN_COMMENT_LENGTH &&
    formData.review.length <= MAX_COMMENT_LENGTH;

  const handleFieldChange = (
    evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const {name, value} = evt.target;
    setFormData({
      ...formData,
      [name]: name === 'rating' ? Number(value) : value,
    });
  };

  const handleSubmit = async (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setIsError(false);
    try {
      await dispatch(
        postCommentAction({
          offerId,
          comment: formData.review,
          rating: formData.rating,
        })
      );
      setFormData({rating: 0, review: ''});
    } catch {
      setIsError(true);
      setFormData({...formData});
    }
  };

  return (
    <form className="reviews__form form" action="#" method="post"
      onSubmit={(evt) => {
        evt.preventDefault();
        void handleSubmit(evt);
      }}
    >
      <label className="reviews__label form__label" htmlFor="review">
        Your review
      </label>
      <div className="reviews__rating-form form__rating">
        {[5, 4, 3, 2, 1].map((value) => (
          <Fragment key={value}>
            <input className="form__rating-input visually-hidden"
              name="rating" value={value} id={`${value}-stars`}
              type="radio"
              checked={formData.rating === value}
              disabled={isCommentSending}
              onChange={handleFieldChange}
            />
            <label htmlFor={`${value}-stars`}
              className="reviews__rating-label form__rating-label"
              title={ratingTitles[value]}
            >
              <svg className="form__star-image" width="37" height="33">
                <use xlinkHref="#icon-star"></use>
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea className="reviews__textarea form__textarea" id="review"
        name="review" placeholder="Tell how was your stay, what you like and what can be improved"
        value={formData.review}
        disabled={isCommentSending}
        onChange={handleFieldChange}
      >
      </textarea>
      {isError &&
        <p style={{color: '#c94f4f', margin: '0'}}>
          Failed to submit the review. Please try again.
        </p>}
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay
          with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button className="reviews__submit form__submit button" type="submit"
          disabled={!isValid || isCommentSending}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default ReviewForm;
