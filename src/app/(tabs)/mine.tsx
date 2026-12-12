import { Link } from 'expo-router';

import { Btn, H1, H2, RecipeRow, Screen, T } from '@/components/ui';
import { useStore } from '@/lib/store';

export default function Mine() {
  const { s } = useStore();
  const shared = s.mine.filter((m) => m.share === 'approved');
  return (
    <Screen>
      <H1>My recipes</H1>
      <T small mute>Every Legend invents something. Yours start at #301.</T>
      <Link href="/new-recipe" asChild>
        <Btn title="+ Write a new recipe" style={{ marginVertical: 14 }} />
      </Link>
      {s.mine.length ? s.mine.map((m) => <RecipeRow key={m.n} r={{ ...m, mine: true }} extra={m.share === 'approved' ? 'Family cookbook' : m.share === 'pending' ? 'Waiting' : undefined} />) : (
        <T mute style={{ textAlign: 'center', padding: 24 }}>No recipes yet. What would you make if you ran the kitchen?</T>
      )}
      {shared.length > 0 && (
        <>
          <H2 style={{ marginTop: 20 }}>In the family cookbook</H2>
          <T small mute>{shared.map((m) => m.t).join(', ')}</T>
        </>
      )}
    </Screen>
  );
}
