import { StateView } from '../../../shared/components/StateView';

export function FavouritesScreen() {
  return (
    <StateView
      icon="heart"
      title="No favourites yet"
      message="Countries you save will appear here."
    />
  );
}
