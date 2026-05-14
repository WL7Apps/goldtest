import { spotPrice } from '../data/spotPrice';

export function useSpotPrice() {
  return { ...spotPrice, isLoading: false };
}
