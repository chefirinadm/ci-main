'use client'

/**
 * Restaurant Guru "Recommended 2026" award. Ids and class names must stay as
 * they are: Restaurant Guru's hosted stylesheet targets them.
 */
const RESTAURANT_URL = 'https://restaurantguru.com/Chef-Irinas-Kitchen-Dubai'

const OVERRIDES = `
#rg-award-chef-irina-reviews #rg26-b-gold > a,
#rg-award-chef-irina-reviews #rg26-b-gold > p { box-sizing: content-box; }
#rg-award-chef-irina-reviews #rg26-b-gold { height: 132px; }
#rg-award-chef-irina-reviews .rg26-b-gold__link,
#rg-award-chef-irina-reviews .rg26-b-gold_year { top: -2px; }
`

export default function RestaurantGuruBadge() {
  return (
    <div id="rg-award-chef-irina-reviews" style={{ display: 'flex', justifyContent: 'center', margin: '32px 0 0' }}>
      <style dangerouslySetInnerHTML={{ __html: OVERRIDES }} />
      <link href="https://awards.infcdn.net/2026_new/r_gold.css" rel="stylesheet" />
      <div
        id="rg26-b-gold"
        className="rg26-rg-award-lang-en_US"
        onClick={(e) => {
          // The links open themselves; the rest of the badge opens the restaurant page.
          if (!(e.target as HTMLElement).closest('a')) window.open(RESTAURANT_URL, '_blank', 'noopener')
        }}
      >
        <a href={RESTAURANT_URL} className="rg26-b-gold_r-link" target="_blank" rel="noopener">
          Chef Irina&apos;s Kitchen
        </a>{' '}
        <p className="rg26-b-gold_center">Recommended</p>{' '}
        <a href="https://restaurantguru.com" className="rg26-b-gold__link" target="_blank" rel="noopener">
          Restaurant Guru
        </a>{' '}
        <p className="rg26-b-gold_year">2026</p>
      </div>
    </div>
  )
}
