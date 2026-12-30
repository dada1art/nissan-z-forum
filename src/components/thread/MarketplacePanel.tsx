import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { MarketplaceDetails } from '../../types/forum';
import { ChassisBadge } from '../ui/Badges';
import { COMING_SOON } from '../ui/Toast';

const STATUS_LABEL: Record<MarketplaceDetails['status'], string> = {
  available: 'Available',
  pending: 'Pending',
  sold: 'Sold',
};

export function MarketplacePanel({ market }: { market: MarketplaceDetails }) {
  const { toast } = useForum();
  const selling = market.listingType === 'FS';
  return (
    <section className="panel" aria-labelledby="market-title" data-testid="market-panel">
      <h2 className="panel-title" id="market-title">
        <span className="ico">
          <ShoppingBag size={17} aria-hidden="true" />
        </span>
        Marketplace
        <span className={'badge ' + (selling ? 'badge-fs' : 'badge-wtb')}>{selling ? 'FS · For Sale' : 'WTB · Wanted'}</span>
      </h2>
      <div className="market">
        <div>
          <div className="sub-label">{selling ? 'Asking price' : 'Budget'}</div>
          <div className="market-price" data-testid="market-price">
            {market.price === null ? (
              'Make offer'
            ) : (
              <>
                ${market.price.toLocaleString('en-US')}
                <small>{market.currency}</small>
              </>
            )}
          </div>
        </div>
        <div className="market-actions">
          <button type="button" className="btn btn-primary" onClick={() => toast(COMING_SOON)} data-testid="contact-seller">
            <MessageCircle size={16} aria-hidden="true" />
            {selling ? 'Contact seller' : 'Contact buyer'}
          </button>
        </div>
        <div className="market-grid">
          <div className="fact">
            <div className="k">Location</div>
            <div className="v" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={15} aria-hidden="true" className="muted" />
              {market.location}
            </div>
          </div>
          <div className="fact">
            <div className="k">Condition</div>
            <div className="v">{market.condition}</div>
          </div>
          <div className="fact">
            <div className="k">Status</div>
            <div className="v">
              <span className={'status status-' + market.status}>{STATUS_LABEL[market.status]}</span>
            </div>
          </div>
          <div className="fact">
            <div className="k">Fits</div>
            <div className="fits">
              {market.fits.map((id) => (
                <ChassisBadge key={id} id={id} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
