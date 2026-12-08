import { site } from '../data/portfolio'

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label={site.name + ' home'}>
      <img src={import.meta.env.BASE_URL + 'brand-mark.png'} width="36" height="36" alt="" />
      <span>harsh<span className="brand-domain">.dev</span></span>
    </a>
  )
}