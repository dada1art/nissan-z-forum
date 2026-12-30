import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForum } from '../../state/ForumProvider';
import type { CategoryId, DiyDetails, GenerationId, MarketplaceDetails, NewThreadInput } from '../../types/forum';
import { Modal } from '../ui/Modal';
import { useUi } from '../layout/UiContext';

type Errors = Partial<Record<'generationId' | 'categoryId' | 'title' | 'body' | 'price', string>>;

const CONDITIONS: MarketplaceDetails['condition'][] = ['New', 'Like New', 'Good', 'Fair', 'For Parts'];
const DIFFICULTIES: DiyDetails['difficulty'][] = ['Easy', 'Moderate', 'Hard'];

export function NewThreadModal() {
  const { newThreadOpen, closeNewThread } = useUi();
  const { generations, categories, garage, query, addThread, toast } = useForum();
  const navigate = useNavigate();

  const defaultGeneration = (): GenerationId | '' => {
    if (query.generation !== 'all') return query.generation;
    if (garage.length === 1) return garage[0];
    return '';
  };

  const [generationId, setGenerationId] = useState<GenerationId | ''>('');
  const [categoryId, setCategoryId] = useState<CategoryId | ''>('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');
  const [difficulty, setDifficulty] = useState<DiyDetails['difficulty']>('Moderate');
  const [timeEstimate, setTimeEstimate] = useState('');
  const [tools, setTools] = useState('');
  const [listingType, setListingType] = useState<'FS' | 'WTB'>('FS');
  const [price, setPrice] = useState('');
  const [locationText, setLocationText] = useState('');
  const [condition, setCondition] = useState<MarketplaceDetails['condition']>('Good');
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (!newThreadOpen) return;
    setGenerationId(defaultGeneration());
    setCategoryId(query.category !== 'all' ? query.category : '');
    setTitle('');
    setBody('');
    setTags('');
    setDifficulty('Moderate');
    setTimeEstimate('');
    setTools('');
    setListingType('FS');
    setPrice('');
    setLocationText('');
    setCondition('Good');
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newThreadOpen]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!generationId) e.generationId = 'Choose a generation.';
    if (!categoryId) e.categoryId = 'Choose a subcategory.';
    const t = title.trim();
    if (!t) e.title = 'Add a title.';
    else if (t.length < 8) e.title = 'The title needs at least 8 characters.';
    else if (t.length > 120) e.title = 'The title can have at most 120 characters.';
    if (!body.trim()) e.body = 'Write something in the body.';
    if (categoryId === 'marketplace' && price.trim() && (Number.isNaN(Number(price)) || Number(price) < 0)) {
      e.price = 'Enter a price as a number, or leave it empty for "Make offer".';
    }
    return e;
  };

  const clearError = (key: keyof Errors) => setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));

  const publish = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById('nt-' + first)?.focus();
      return;
    }
    const input: NewThreadInput = {
      title: title.trim(),
      body: body.trim(),
      generationId: generationId as GenerationId,
      categoryId: categoryId as CategoryId,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };
    if (categoryId === 'diy') {
      input.diy = {
        difficulty,
        timeEstimate: timeEstimate.trim() || 'Not listed',
        tools: tools
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
    }
    if (categoryId === 'marketplace') {
      input.marketplace = {
        listingType,
        price: price.trim() ? Number(price) : null,
        location: locationText.trim() || 'Not listed',
        condition,
      };
    }
    const thread = addThread(input);
    closeNewThread();
    toast('Thread posted');
    navigate('/t/' + thread.id);
  };

  return (
    <Modal
      open={newThreadOpen}
      onClose={closeNewThread}
      title="New Thread"
      subtitle="Share a guide, a build, a question, or a listing."
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={closeNewThread}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={publish} data-testid="publish-thread">
            Publish
          </button>
        </>
      }
    >
      <form
        className="form-grid"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          publish();
        }}
        data-testid="new-thread-form"
      >
        <div className="field">
          <label htmlFor="nt-generationId">
            Generation<span className="req">*</span>
          </label>
          <select
            id="nt-generationId"
            className="select"
            value={generationId}
            onChange={(e) => {
              setGenerationId(e.target.value as GenerationId | '');
              clearError('generationId');
            }}
            aria-invalid={errors.generationId ? true : undefined}
            data-autofocus
          >
            <option value="">Choose a generation</option>
            {generations.map((g) => (
              <option key={g.id} value={g.id}>
                {g.chassis} · {g.models[0]} ({g.years})
              </option>
            ))}
          </select>
          {errors.generationId ? (
            <span className="field-error" role="alert">
              {errors.generationId}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="nt-categoryId">
            Subcategory<span className="req">*</span>
          </label>
          <select
            id="nt-categoryId"
            className="select"
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value as CategoryId | '');
              clearError('categoryId');
            }}
            aria-invalid={errors.categoryId ? true : undefined}
          >
            <option value="">Choose a subcategory</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          {errors.categoryId ? (
            <span className="field-error" role="alert">
              {errors.categoryId}
            </span>
          ) : null}
        </div>

        <div className="field full">
          <label htmlFor="nt-title">
            Title<span className="req">*</span>
          </label>
          <input
            id="nt-title"
            className="input"
            value={title}
            maxLength={140}
            onChange={(e) => {
              setTitle(e.target.value);
              clearError('title');
            }}
            placeholder="For example: Z34 clutch pedal stays on the floor"
            aria-invalid={errors.title ? true : undefined}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            {errors.title ? (
              <span className="field-error" role="alert">
                {errors.title}
              </span>
            ) : (
              <span className="hint">8–120 characters</span>
            )}
            <span className="hint">{title.trim().length}/120</span>
          </div>
        </div>

        <div className="field full">
          <label htmlFor="nt-body">
            Body<span className="req">*</span>
          </label>
          <textarea
            id="nt-body"
            className="textarea"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              clearError('body');
            }}
            placeholder="Describe the job, the problem, or the item. Include the year and trim if it matters."
            aria-invalid={errors.body ? true : undefined}
            style={{ minHeight: 130 }}
          />
          {errors.body ? (
            <span className="field-error" role="alert">
              {errors.body}
            </span>
          ) : null}
        </div>

        <div className="field full">
          <label htmlFor="nt-tags">Tags</label>
          <input
            id="nt-tags"
            className="input"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Separate tags with commas, for example: CSC, clutch, manual"
          />
        </div>

        {categoryId === 'diy' ? (
          <div className="cond-block" data-testid="diy-fields">
            <div className="cond-title">DIY guide details</div>
            <div className="field">
              <span className="label" id="nt-difficulty-label">
                Difficulty
              </span>
              <div className="segmented" role="group" aria-labelledby="nt-difficulty-label">
                {DIFFICULTIES.map((d) => (
                  <button key={d} type="button" aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label htmlFor="nt-time">Time</label>
              <input
                id="nt-time"
                className="input"
                value={timeEstimate}
                onChange={(e) => setTimeEstimate(e.target.value)}
                placeholder="For example: 2–3 hours"
              />
            </div>
            <div className="field full">
              <label htmlFor="nt-tools">Tools</label>
              <input
                id="nt-tools"
                className="input"
                value={tools}
                onChange={(e) => setTools(e.target.value)}
                placeholder="Separate tools with commas"
              />
            </div>
          </div>
        ) : null}

        {categoryId === 'marketplace' ? (
          <div className="cond-block" data-testid="market-fields">
            <div className="cond-title">Listing details</div>
            <div className="field">
              <span className="label" id="nt-listing-label">
                Listing type
              </span>
              <div className="segmented" role="group" aria-labelledby="nt-listing-label">
                <button type="button" aria-pressed={listingType === 'FS'} onClick={() => setListingType('FS')}>
                  For Sale (FS)
                </button>
                <button type="button" aria-pressed={listingType === 'WTB'} onClick={() => setListingType('WTB')}>
                  Wanted (WTB)
                </button>
              </div>
            </div>
            <div className="field">
              <label htmlFor="nt-price">Price (CAD)</label>
              <input
                id="nt-price"
                className="input"
                inputMode="decimal"
                value={price}
                onChange={(e) => {
              setPrice(e.target.value);
              clearError('price');
            }}
                placeholder="Leave empty for Make offer"
                aria-invalid={errors.price ? true : undefined}
              />
              {errors.price ? (
                <span className="field-error" role="alert">
                  {errors.price}
                </span>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="nt-location">Location</label>
              <input
                id="nt-location"
                className="input"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                placeholder="For example: Montreal, QC"
              />
            </div>
            <div className="field">
              <label htmlFor="nt-condition">Condition</label>
              <select
                id="nt-condition"
                className="select"
                value={condition}
                onChange={(e) => setCondition(e.target.value as MarketplaceDetails['condition'])}
              >
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}
        <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">
          Publish
        </button>
      </form>
    </Modal>
  );
}
